interface ProductResponse {
	products: { id: string }[];
}

interface Release {
	file?: { downloadLink: string };
	releaseBranch: string;
	releaseDate: string;
	releaseNote?: string;
	targetArchitecture: string;
	targetOperatingSystem: string;
	version: string;
}

const portalUrl = 'https://softwarecenter.qualcomm.com/';
const apiUrl = 'https://apigwx-aws.qualcomm.com/qsc/internal/v1';
// The API intermittently exceeds ky's default ten-second timeout from CI runners,
// failing a different Qualcomm shard each run, so allow more time and retry.
const request = { timeout: 30_000, retry: { limit: 3, retryOnTimeout: true } };

// The public catalog uses an API key shipped in the current web client. Read
// the client configuration instead of baking that rotating key into a shard.
async function readClientConfig(): Promise<(key: string) => string> {
	const html = await Anthelion.ky(portalUrl, request).text();
	const moduleUrls = [...html.matchAll(/<link rel="modulepreload" href="([^"]+\.js)">/g)].map(
		([, path]) => new URL(path!, portalUrl),
	);
	const scripts = await Promise.all(moduleUrls.map((url) => Anthelion.ky(url, request).text()));
	const script = scripts.find((script) => script.includes('qscInternalApiKey:"'))!;
	const {
		groups: [config],
	} = Anthelion.match(script, /apigeeConfig:\{([^}]+)\}/);

	return (key) => Anthelion.match(config!, new RegExp(`${key}:"([^"]+)"`)).groups[0]!;
}

/**
 * Every release the catalog lists for a Software Center product, newest first.
 * `productName` is the catalog's own name, as it appears in a download path -
 * `Qualcomm_Launcher`, `Windows_Graphics_Driver`.
 */
async function getReleases(productName: string): Promise<Release[]> {
	const getConfig = await readClientConfig();
	const headers = () => ({
		Accept: 'application/json',
		Authorization: getConfig('qscInternalApiKey'),
		'Content-Type': 'application/json',
		'X-QCOM-AppName': getConfig('appName'),
		'X-QCOM-ClientId': getConfig('clientId'),
		'X-QCOM-ClientType': getConfig('clientType'),
		'X-QCOM-TokenType': 'apikey',
		'X-QCOM-TracingID': crypto.randomUUID(),
	});

	const { products } = await Anthelion.ky
		.get(`${apiUrl}/products/`, {
			...request,
			headers: headers(),
			searchParams: { name: productName },
		})
		.json<ProductResponse>();

	const { releases } = await Anthelion.ky
		.get(`${apiUrl}/products/${products[0]!.id}/releases`, {
			...request,
			headers: headers(),
		})
		.json<{ releases: Release[] }>();

	return releases.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
}

/**
 * Newest production release of a product for one target OS, and every download it
 * publishes for that version. `targetOperatingSystem` is the catalog's own value:
 * `Windows` for a per-platform release, `All` when one archive carries every
 * platform. Products whose version scheme has changed over time need
 * {@link getReleases} instead, since this compares version strings.
 */
async function getLatestRelease(
	productName: string,
	targetOperatingSystem: string,
): Promise<{ version: string; urls: string[] }> {
	const candidates = (await getReleases(productName))
		.filter(
			(release) =>
				release.releaseBranch === 'Production' &&
				release.targetOperatingSystem === targetOperatingSystem &&
				release.file?.downloadLink,
		)
		.sort((a, b) => Anthelion.compareVersions(b.version, a.version));
	const version = candidates[0]!.version;

	return {
		version,
		urls: [
			...new Set(
				candidates
					.filter((release) => release.version === version)
					.map((release) => release.file!.downloadLink),
			),
		],
	};
}

function product(name: string, os: 'Windows' | 'All' = 'Windows') {
	return defineShard({
		strategy: async () => {
			const { version, urls } = await getLatestRelease(name, os);
			return { version, data: urls };
		},
		urls: ({ data }) => data,
	});
}

const downloadPath = 'software/tools/Windows_Graphics_Driver/Windows/ARM64';

export default {
	'Qualcomm.AdrenoGraphicsDriver': defineShard({
		strategy: async () => {
			// The version scheme changed from a build-stamped 260523131.0.152.1 to a dated
			// 2026.08.2, so take the newest release date rather than comparing version
			// strings - getReleases already returns them newest first.
			const releases = await getReleases('Windows_Graphics_Driver');
			const latest = releases.find(
				(release) =>
					release.targetOperatingSystem === 'Windows' &&
					release.targetArchitecture === 'ARM64' &&
					release.file?.downloadLink,
			);
			if (!latest) {
				throw new Error('No Windows ARM64 release found');
			}

			return { version: latest.version, data: latest };
		},
		urls: ({ data }) => [data.file!.downloadLink],
		// The release notes PDF is named after the driver version, which a build-stamped
		// package version does not contain, so use the file name the API reports.
		releaseNotes: ({ data }) => ({
			releaseNotesUrl: data.releaseNote
				? `https://softwarecenter.qualcomm.com/api/download/${downloadPath}/${data.version}/release-notes/${data.releaseNote}`
				: undefined,
		}),
	}),
	'Qualcomm.HexagonNPUDriver': product('Qualcomm_HND'),
	'Qualcomm.Launcher': product('Qualcomm_Launcher'),
	// One archive includes every platform.
	'Qualcomm.SecurityTools': product('Qualcomm_Security_Tools', 'All'),
	'Qualcomm.Snapdragon.ESRT': defineShard({
		strategy: async () => {
			const releases = await getReleases('Snapdragon_ESRT');
			const latest = releases.find(
				(release) =>
					release.releaseBranch === 'Production' &&
					release.targetOperatingSystem === 'Windows' &&
					release.file?.downloadLink,
			)!;

			// The catalog carries a four-part file version (1.0.4.0) while the release is
			// named with three (1.0.4).
			return { version: latest.version.replace(/\.0$/, ''), data: latest.file!.downloadLink };
		},
		urls: ({ data }) => [data],
	}),
	'Qualcomm.SoftwareCenter': product('Qualcomm_Software_Center'),
};

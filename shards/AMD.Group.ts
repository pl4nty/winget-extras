import { mirrorFile } from '@/scripts/shards-lib/mirror';

// AMD drops Bun's default User-Agent and requires a Referer for driver downloads.
const headers = { 'User-Agent': 'winget-extras' };
const driverHeaders = { ...headers, Referer: 'https://www.amd.com/' };

/** URL of a winget.tplant.com.au copy of a drivers.amd.com file, uploaded if missing. */
function mirrorDriver(packageIdentifier: string, version: string, url: string) {
	return mirrorFile(packageIdentifier, version, url.split('/').at(-1)!, () =>
		Anthelion.ky(url, { headers: driverHeaders, timeout: 300_000, retry: 3 }),
	);
}

const bugReportUrl = 'https://drivers.amd.com/drivers/software/amdbugreporttool.exe';

export default {
	'AMD.AMDSoftwareAdrenalinEdition': defineShard({
		strategy: async () => {
			const page = await Anthelion.ky('https://www.amd.com/en/support/download/drivers.html', {
				headers,
			}).text();
			const {
				groups: [url, version],
			} = Anthelion.match(
				page,
				/(https:\/\/drivers\.amd\.com\/drivers\/installer\/[^"]+\/amd-software-adrenalin-edition-([\d.]+)-minimalsetup-\d+_web\.exe)/,
			);
			return { version: version!, data: { url: url! } };
		},
		urls: async ({ version, data }) => [
			await mirrorDriver('AMD.AMDSoftwareAdrenalinEdition', version, data.url),
		],
		releaseNotes: ({ version }) => ({
			releaseNotesUrl: `https://www.amd.com/en/resources/support-articles/release-notes/RN-RAD-WIN-${version.replaceAll('.', '-')}.html`,
		}),
	}),
	'AMD.BugReportTool': defineShard({
		strategy: async () => {
			const response = await Anthelion.ky(bugReportUrl, {
				headers: driverHeaders,
				timeout: 300_000,
				retry: 3,
			});
			const state = response.headers.get('etag');
			if (!state) {
				throw new Error('No ETag header found');
			}
			const file = await response.bytes();

			// komac can't send the Referer drivers.amd.com needs, so serve it the downloaded file
			const server = Bun.serve({ port: 0, fetch: () => new Response(file) });
			const { versions } = await Anthelion.komac
				.analyzeInstaller(`http://localhost:${server.port}/amdbugreporttool.exe`)
				.finally(() => server.stop());
			if (!versions.product) {
				throw new Error('No ProductVersion found');
			}

			return { version: versions.product, data: { file, state } };
		},
		urls: async ({ version, data }) => [
			{
				url: await mirrorFile(
					'AMD.BugReportTool',
					version,
					'amdbugreporttool.exe',
					async () => data.file,
				),
				overrides: { Architecture: 'x64' },
			},
		],
		state: ({ data }) => data.state,
	}),
	'AMD.ChipsetSoftware': defineShard({
		strategy: async () => {
			const page = await Anthelion.ky(
				'https://www.amd.com/en/support/downloads/drivers.html/chipsets/am5/x870e.html',
				{ headers },
			).text();
			const {
				groups: [url, version],
			} = Anthelion.match(
				page,
				/(https:\/\/drivers\.amd\.com\/drivers\/amd_chipset_software_([\d.]+)\.exe)/i,
			);
			return { version: version!, data: { url: url! } };
		},
		urls: async ({ version, data }) => [
			{
				url: await mirrorDriver('AMD.ChipsetSoftware', version, data.url),
				overrides: { Architecture: 'x64' },
			},
		],
		releaseNotes: ({ version }) => ({
			releaseNotesUrl: `https://www.amd.com/en/resources/support-articles/release-notes/RN-RYZEN-CHIPSET-${version.replaceAll('.', '-')}.html`,
		}),
	}),
	// Ryzen 3000–4000 processors use the 2.14 branch.
	'AMD.RyzenMaster.2': defineShard({
		strategy: async () => {
			const page = await Anthelion.ky(
				'https://www.amd.com/en/products/software/ryzen-master.html',
				{
					headers,
				},
			).text();
			const {
				groups: [url, version],
			} = Anthelion.match(
				page,
				/(https:\/\/drivers\.amd\.com\/drivers\/amd_ryzen_master_(2\.[\d.]+)\.exe)/,
			);
			const {
				groups: [releaseNotesUrl],
			} = Anthelion.match(page, /href="([^"]*RN-RYZEN-MASTER-2-14[^"]*)"/);
			return {
				version: version!,
				data: { url: url!, releaseNotesUrl: releaseNotesUrl! },
			};
		},
		urls: async ({ version, data }) => [
			{
				// The setup is a 32-bit stub that installs a 64-bit app
				overrides: { Architecture: 'x64' },
				url: await mirrorDriver('AMD.RyzenMaster.2', version, data.url),
			},
		],
		releaseNotes: ({ data }) => ({
			releaseNotesUrl: new URL(data.releaseNotesUrl, 'https://www.amd.com').href,
		}),
	}),
	'AMD.RyzenMaster': defineShard({
		strategy: async () => {
			const page = await Anthelion.ky(
				'https://www.amd.com/en/products/software/ryzen-master.html',
				{
					headers,
				},
			).text();
			const {
				groups: [url, version],
			} = Anthelion.match(
				page,
				/(https:\/\/drivers\.amd\.com\/drivers\/amd_ryzen_master_(3\.[\d.]+)\.exe)/,
			);
			return { version: version!, data: { url: url! } };
		},
		urls: async ({ version, data }) => [
			{
				url: await mirrorDriver('AMD.RyzenMaster', version, data.url),
				overrides: { Architecture: 'x64' },
			},
		],
	}),
};

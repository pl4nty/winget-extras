// HP's support site lists the UPD packages per OS through this endpoint.
const OS = {
	x64: { id: '792898937266030878164166465223921', name: 'Windows 10 (64-bit)', arch: '64-bit' },
	x86: { id: '41696735586967302609327735059400', name: 'Windows 10 (32-bit)', arch: '32-bit' },
	arm64: {
		id: '16144137901514415411821122407512213166102',
		name: 'Windows 11 on ARM (64-bit)',
		arch: 'ARM64-bit',
	},
};

type DriverDetails = {
	data: {
		softwareTypes?: {
			softwareDriversList: {
				latestVersionDriver: { title: string; version: string; fileUrl: string };
			}[];
		}[];
	};
};

async function getDriver(language: string, { id, name, arch }: (typeof OS)[keyof typeof OS]) {
	const { data } = await Anthelion.ky
		.post('https://support.hp.com/wcc-services/swd-v2/driverDetails', {
			headers: { Referer: 'https://support.hp.com/' },
			json: {
				productLineCode: '',
				lc: 'en',
				cc: 'us',
				osTMSId: id,
				osName: name,
				productSeriesOid: 503548,
				platformId: id,
			},
		})
		.json<DriverDetails>();

	const driver = (data.softwareTypes ?? [])
		.flatMap((type) => type.softwareDriversList)
		.map((entry) => entry.latestVersionDriver)
		.find((entry) => entry.title === `HP Universal Print Driver for Windows ${language} (${arch})`);
	if (!driver) throw new Error(`No UPD ${language} ${arch} driver listed for ${name}`);

	return { version: driver.version.replace(/^v/i, ''), url: driver.fileUrl };
}

function universalPrintDriver(language: string, ...architectures: (keyof typeof OS)[]) {
	return defineShard({
		strategy: async () => {
			const drivers = await Promise.all(architectures.map((arch) => getDriver(language, OS[arch])));
			const versions = drivers.map(({ version }) => version);
			if (new Set(versions).size > 1) {
				throw new Error(
					`UPD ${language} versions differ: ${architectures.map((arch, i) => `${arch} ${versions[i]}`).join(', ')}`,
				);
			}
			return { version: versions[0]!, data: drivers.map(({ url }) => url) };
		},
		urls: ({ data }) => data,
	});
}

export default {
	// The WHQL build covers Windows 10 x86/x64 and Windows 11 ARM64 with one version number.
	'HP.UniversalPrintDriver.PCL6': universalPrintDriver('PCL6', 'x86', 'x64', 'arm64'),
	// HP publishes the PostScript driver for Windows 10 x86/x64 only (no ARM64 build).
	'HP.UniversalPrintDriver.PostScript': universalPrintDriver('PostScript', 'x86', 'x64'),
};

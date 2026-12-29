function goldenSoftware(id: string, name: string, folder: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://support.goldensoftware.com/api/v2/help_center/en-us/articles/${id}.json`,
			regex: new RegExp(String.raw`${name} (?<version>(?<major>\d+)\.\d+\.\d+) \(`, 'i'),
		},
		urls: [
			{
				url: `https://downloads.goldensoftware.com/programs/${folder}{captures.major}/${name}_{captures.major}_Installer.msi`,
				overrides: { Architecture: 'x64' },
			},
			{
				url: `https://downloads.goldensoftware.com/programs/${folder}{captures.major}/${name}_{captures.major}_Installer.exe`,
				overrides: { Architecture: 'x64' },
			},
		],
	});
}

export default {
	'GoldenSoftware.Grapher': goldenSoftware('228070288', 'Grapher', 'grapher'),
	'GoldenSoftware.Surfer': goldenSoftware('228069868', 'Surfer', 'surfer'),
};

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.goldensoftware.com/api/v2/help_center/en-us/articles/228070288.json',
		regex: /Grapher (?<version>(?<major>\d+)\.\d+\.\d+) \(/i,
	},
	urls: [
		{
			url: 'https://downloads.goldensoftware.com/programs/grapher{captures.major}/Grapher_{captures.major}_Installer.msi',
			architecture: 'x64',
		},
		{
			url: 'https://downloads.goldensoftware.com/programs/grapher{captures.major}/Grapher_{captures.major}_Installer.exe',
			architecture: 'x64',
		},
	],
});

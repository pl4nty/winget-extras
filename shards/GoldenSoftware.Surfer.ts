export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.goldensoftware.com/api/v2/help_center/en-us/articles/228069868.json',
		regex: /Surfer (?<version>(?<major>\d+)\.\d+\.\d+) \(/i,
	},
	urls: [
		{
			url: 'https://downloads.goldensoftware.com/programs/surfer{captures.major}/Surfer_{captures.major}_Installer.msi',
			overrides: { Architecture: 'x64' },
		},
		{
			url: 'https://downloads.goldensoftware.com/programs/surfer{captures.major}/Surfer_{captures.major}_Installer.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});

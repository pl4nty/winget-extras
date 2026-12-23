export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.winitor.com/tools/pestudio/changes.log',
		regex: /(?:Version|to) (\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.winitor.com/tools/pestudio/current/pestudio.zip',
			nestedInstallerMatches: ['pestudio/pestudio.exe'],
		},
	],
	releaseNotes: {
		source: 'plain-text',
		sourceUrl: 'https://www.winitor.com/tools/pestudio/changes.log',
		characterLimit: 5000,
	},
	replace: true,
});

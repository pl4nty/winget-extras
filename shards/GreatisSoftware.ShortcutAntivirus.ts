export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.greatis.com/security/shortcut_antivirus.html',
		regex: /Version (\d+(?:\.\d+)+) released/i,
	},
	urls: [
		{
			url: 'https://www.regrunreanimator.com/shortcutantivirus.zip',
			nestedInstallerMatches: ['ShortcutAntivirusStart.exe'],
		},
	],
});

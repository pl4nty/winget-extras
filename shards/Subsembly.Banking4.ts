export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://banking4.de/banking4-windows-updates.php',
		regex: /(\d+\.\d+\.\d+\.\d+)/i,
	},
	urls: ['https://subsembly.com/download/TopBanking4Setup.exe'],
});

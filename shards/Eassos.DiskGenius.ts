export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.diskgenius.com/download.php',
		regex: /\[ Ver (?<version>\d+\.\d+\.\d+)\.(?<build>\d+) \]/i,
	},
	urls: ['https://download2.eassos.com/DGEngSetup{version|.|}{captures.build}.exe'],
});

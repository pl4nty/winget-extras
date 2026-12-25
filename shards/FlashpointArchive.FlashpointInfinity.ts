export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://flashpointarchive.org/downloads',
		regex: /Flashpoint Infinity (?<version>\d+(?:\.\d+)+)\s*</,
	},
	urls: ['https://download.flashpointarchive.org/FlashpointInstaller.exe'],
});

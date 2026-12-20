export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://freefilesync.org/download.php',
		regex: /FreeFileSync_(\d+(?:\.\d+)+)_Windows_Setup\.exe/i,
	},
	urls: ['https://freefilesync.org/download/FreeFileSync_{version}_Windows_Setup.exe'],
});

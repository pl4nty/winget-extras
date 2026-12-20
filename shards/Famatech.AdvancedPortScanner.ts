export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.advanced-port-scanner.com/',
		regex: /Advanced_Port_Scanner_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.advanced-port-scanner.com/download/files/Advanced_Port_Scanner_{version}.exe',
	],
});

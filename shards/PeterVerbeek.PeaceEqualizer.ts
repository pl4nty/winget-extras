export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://sourceforge.net/projects/peace-equalizer-apo-extension/files/PeaceSetup.exe/download',
	],
	state: {
		source: 'response-header',
		url: 'https://sourceforge.net/projects/peace-equalizer-apo-extension/files/PeaceSetup.exe/download',
		header: 'etag',
	},
	replace: true,
});

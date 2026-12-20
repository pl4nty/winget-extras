export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://downloads.auslogics.com/en/disk-defrag-ultimate/auslogics-disk-defrag-ultimate-setup.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.auslogics.com/en/disk-defrag-ultimate/auslogics-disk-defrag-ultimate-setup.exe',
		header: 'etag',
	},
	replace: true,
});

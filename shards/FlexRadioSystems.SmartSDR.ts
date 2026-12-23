export default defineShard({
	strategy: 'sort-versions',
	sortVersions: { url: 'https://www.flexradio.com/software/', regex: /SmartSDR v(\d+(?:\.\d+)+)/i },
	urls: [
		'https://smartsdr.flexradio.com/SmartSDR_v{version}_x64.msi',
		'https://smartsdr.flexradio.com/SmartSDR_v{version}_arm64.msi',
	],
});

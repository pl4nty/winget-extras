export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: { id: 48264, regex: /^iisexpress_(?:x86|amd64)_en-US\.msi$/i },
	version: { source: 'display' },
	state: { source: 'value', value: '{version}' },
});

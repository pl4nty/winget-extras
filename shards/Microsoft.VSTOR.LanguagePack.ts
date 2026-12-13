export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: { id: 105891, regex: /^vstor40_LP_(?:x86|x64)_[a-z]{3}\.exe$/i },
	version: { source: 'file' },
	state: { source: 'value', value: '{version}' },
});

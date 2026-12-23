export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: { id: 30679, regex: /^vcredist_arm\.exe$/i },
	version: { source: 'file' },
	state: { source: 'value', value: '{version}' },
});

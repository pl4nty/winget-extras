export default defineShard({
	strategy: 'github-release',
	github: { owner: 'intel', repo: 'intel-one-mono' },
	urls: [
		'https://github.com/intel/intel-one-mono/releases/download/{github.rawTag}/intel-one-mono-ttf.zip',
	],
	versionRemove: 'V',
});

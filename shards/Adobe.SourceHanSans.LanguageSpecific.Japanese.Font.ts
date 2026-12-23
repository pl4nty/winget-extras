export default defineShard({
	strategy: 'github-release',
	github: { owner: 'adobe-fonts', repo: 'source-han-sans' },
	urls: [
		'https://github.com/adobe-fonts/source-han-sans/releases/download/{version}R/07_SourceHanSansJ.zip',
	],
	versionRemove: 'R',
});

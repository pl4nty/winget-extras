export default defineShard({
	strategy: 'github-release',
	github: { owner: 'hfg-gmuend', repo: 'openmoji' },
	urls: ['https://github.com/hfg-gmuend/openmoji/releases/download/{version}/openmoji-font.zip'],
});

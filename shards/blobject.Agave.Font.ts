export default defineShard({
	strategy: 'github-release',
	github: { owner: 'blobject', repo: 'agave' },
	urls: ['https://github.com/blobject/agave/archive/refs/tags/{github.rawTag}.zip'],
});

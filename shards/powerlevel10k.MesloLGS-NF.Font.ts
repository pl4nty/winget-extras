export default defineShard({
	strategy: 'github-release',
	github: { owner: 'romkatv', repo: 'powerlevel10k-media' },
	urls: ['https://github.com/romkatv/powerlevel10k-media/archive/refs/tags/v{version}.zip'],
});

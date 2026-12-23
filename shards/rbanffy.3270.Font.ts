export default defineShard({
	strategy: 'github-release',
	github: { owner: 'rbanffy', repo: '3270font', method: 'api-list' },
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'rsms', repo: 'inter' },
	urls: ['https://github.com/rsms/inter/releases/download/v{version}/Inter-{version}.zip'],
});

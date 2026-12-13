export default defineShard({
	strategy: 'github-release',
	github: { owner: 'gabrielelana', repo: 'awesome-terminal-fonts' },
	urls: ['https://github.com/gabrielelana/awesome-terminal-fonts/archive/refs/tags/v{version}.zip'],
});

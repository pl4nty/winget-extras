export default defineShard({
	strategy: 'github-release',
	github: { owner: 'Twixes', repo: 'SF-Mono-Powerline' },
	urls: ['https://github.com/Twixes/SF-Mono-Powerline/archive/refs/tags/{github.rawTag}.zip'],
});

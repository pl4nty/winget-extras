export default defineShard({
	strategy: 'github-release',
	github: { owner: 'madmalik', repo: 'mononoki' },
	urls: ['https://github.com/madmalik/mononoki/releases/download/{version}/mononoki.zip'],
});

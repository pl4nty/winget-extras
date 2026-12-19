export default defineShard({
	strategy: 'github-release',
	github: { owner: 'github', repo: 'hubot-sans' },
	urls: ['https://github.com/github/hubot-sans/releases/download/v{version}/Hubot-Sans.zip'],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'jenskutilek', repo: 'sudo-font' },
	urls: ['https://github.com/jenskutilek/sudo-font/releases/download/v{version}/sudo.zip'],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'wxWidgets', repo: 'wxWidgets' },
	urls: [
		'https://github.com/wxWidgets/wxWidgets/releases/download/v{version}/wxMSW-{version}-Setup.exe',
	],
});

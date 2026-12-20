export default defineShard({
	strategy: 'github-release',
	github: { owner: 'microsoft', repo: 'cascadia-code' },
	urls: [
		'https://github.com/microsoft/cascadia-code/releases/download/v{version}/CascadiaCode-{version}.zip',
	],
});

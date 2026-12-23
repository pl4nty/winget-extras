export default defineShard({
	strategy: 'github-release',
	github: { owner: 'JetBrains', repo: 'JetBrainsMono' },
	urls: [
		'https://github.com/JetBrains/JetBrainsMono/releases/download/v{version}/JetBrainsMono-{version}.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'modmii', repo: 'modmii.github.io' },
	urls: [
		{
			url: 'https://github.com/modmii/modmii.github.io/releases/download/{version}/ModMii.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});

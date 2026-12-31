export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'Lora-Cyrillic', branch: 'main', path: 'fonts/otf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/Lora-Cyrillic/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/otf/Lora-'],
		},
	],
});

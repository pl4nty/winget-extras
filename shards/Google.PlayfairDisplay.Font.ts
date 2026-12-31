export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'aaronbell', repo: 'Playfair-Display', branch: 'master', path: 'fonts/otf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/aaronbell/Playfair-Display/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/otf/PlayfairDisplay-'],
		},
	],
});

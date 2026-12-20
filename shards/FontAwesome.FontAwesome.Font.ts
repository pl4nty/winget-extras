export default defineShard({
	strategy: 'github-release',
	github: { owner: 'FortAwesome', repo: 'Font-Awesome' },
	urls: [
		'https://github.com/FortAwesome/Font-Awesome/releases/download/{version}/fontawesome-free-{version}-desktop.zip',
	],
});

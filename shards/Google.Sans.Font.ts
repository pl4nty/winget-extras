export default defineShard({
	strategy: 'github-release',
	github: { owner: 'googlefonts', repo: 'googlesans' },
	urls: [
		'https://github.com/googlefonts/googlesans/releases/download/v{version}/GoogleSans-v{version}.zip',
	],
});

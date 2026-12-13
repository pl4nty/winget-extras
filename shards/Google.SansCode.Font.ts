export default defineShard({
	strategy: 'github-release',
	github: { owner: 'googlefonts', repo: 'googlesans-code' },
	urls: [
		'https://github.com/googlefonts/googlesans-code/releases/download/v{version}/GoogleSansCode-v{version}.zip',
	],
});

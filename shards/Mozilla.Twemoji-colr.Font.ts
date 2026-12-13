export default defineShard({
	strategy: 'github-release',
	github: { owner: 'mozilla', repo: 'twemoji-colr' },
	urls: [
		'https://github.com/mozilla/twemoji-colr/releases/download/v{version}/Twemoji.Mozilla.ttf',
	],
});

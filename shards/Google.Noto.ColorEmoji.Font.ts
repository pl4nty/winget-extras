export default defineShard({
	strategy: 'github-release',
	github: { owner: 'googlefonts', repo: 'noto-emoji' },
	version: { source: 'fontVersion' },
	urls: [
		'https://github.com/googlefonts/noto-emoji/raw/refs/tags/{github.rawTag}/2D/fonts/NotoColorEmoji.ttf',
	],
	state: { source: 'value', value: '{github.rawTag}' },
});

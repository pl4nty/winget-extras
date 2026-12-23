export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://github.com/tetunori/fluent-emoji-webfont/tags.atom',
		regex: /releases\/tag\/v(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		'https://github.com/tetunori/fluent-emoji-webfont/raw/refs/tags/v{version}/dist/FluentEmojiColor.ttf',
	],
});

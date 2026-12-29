function fluentEmojiWebfont(file: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://github.com/tetunori/fluent-emoji-webfont/tags.atom',
			regex: /releases\/tag\/v(\d+(?:\.\d+)+)"/i,
		},
		urls: [
			`https://github.com/tetunori/fluent-emoji-webfont/raw/refs/tags/v{version}/dist/${file}.ttf`,
		],
	});
}

export default {
	'tetunori.FluentEmojiWebfont.Color.Font': fluentEmojiWebfont('FluentEmojiColor'),
	'tetunori.FluentEmojiWebfont.Flat.Font': fluentEmojiWebfont('FluentEmojiFlat'),
};

export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://github.com/powerline/powerline/tags.atom',
		regex: /releases\/tag\/(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		'https://github.com/powerline/powerline/raw/refs/tags/{version}/font/PowerlineSymbols.otf',
	],
});

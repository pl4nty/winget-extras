export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://github.com/microsoft/fluentui-system-icons/tags.atom',
		regex: /releases\/tag\/(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		'https://github.com/microsoft/fluentui-system-icons/raw/refs/tags/{version}/fonts/FluentSystemIcons-Resizable.ttf',
	],
});

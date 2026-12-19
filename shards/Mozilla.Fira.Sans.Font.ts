export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://github.com/mozilla/Fira/tags.atom',
		regex: /releases\/tag\/(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://github.com/mozilla/Fira/archive/refs/tags/{version}.zip'],
});

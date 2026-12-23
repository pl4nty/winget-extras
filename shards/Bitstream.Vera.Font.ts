export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.gnome.org/sources/ttf-bitstream-vera/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://download.gnome.org/sources/ttf-bitstream-vera/{version}/ttf-bitstream-vera-{version}.zip',
	],
});

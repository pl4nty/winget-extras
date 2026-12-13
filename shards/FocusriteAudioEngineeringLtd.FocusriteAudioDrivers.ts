export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.focusrite.com/focusrite/scarlett-2nd-gen/scarlett-2i4-2nd-gen',
		regex: /focusritedriver_(?<version>\d+\.\d+\.\d+_\d+)\.exe/i,
	},
	version: '{version|_|.}',
	urls: [
		'https://fael-downloads-prod.focusrite.com/customer/prod/downloads/focusritedriver_{version}.exe',
	],
});

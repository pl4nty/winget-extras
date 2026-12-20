export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://dl.winehq.org/wine/wine-gecko/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://dl.winehq.org/wine/wine-gecko/{version}/wine-gecko-{version}-x86_64.msi',
		'https://dl.winehq.org/wine/wine-gecko/{version}/wine-gecko-{version}-x86.msi',
	],
});

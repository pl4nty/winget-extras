export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://files.ax86.net/terminus-ttf/files/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	urls: ['https://files.ax86.net/terminus-ttf/files/{version}/terminus-ttf-{version}.zip'],
});

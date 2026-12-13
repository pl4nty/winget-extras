export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://ftp.gnu.org/gnu/freefont/',
		regex: /href=["']freefont-ttf-(\d{8})\.zip["']/i,
	},
	urls: ['https://ftpmirror.gnu.org/gnu/freefont/freefont-ttf-{version}.zip'],
});

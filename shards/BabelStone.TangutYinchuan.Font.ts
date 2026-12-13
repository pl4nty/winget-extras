export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.babelstone.co.uk/Fonts/Yinchuan.html',
		regex: /<td class="sl">(\d+\.\d+)<\/td>/i,
	},
	urls: ['https://www.babelstone.co.uk/Fonts/Download/TangutYinchuan.ttf'],
	replace: true,
});

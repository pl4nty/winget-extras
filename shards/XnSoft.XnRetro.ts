export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.xnview.com/old_versions/XnRetro/',
		regex: /XnRetro-(\d+(?:\.\d+)+)-win-x64\.zip/i,
	},
	urls: ['https://download.xnview.com/old_versions/XnRetro/XnRetro-{version}-win-x64.zip'],
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.samsung.com/uk/support/model/NP270E5E-K05SE/',
		regex: /"filePath":"(?<path>SW\/\d+\/\d+\/Easy_Software_Manager_(?<version>[\d.]+)\.ZIP)"/i,
	},
	urls: ['https://downloadcenter.samsung.com/content/{captures.path}'],
});

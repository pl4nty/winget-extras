function samsung(regex: RegExp) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.samsung.com/uk/support/model/NP270E5E-K05SE/',
			regex,
		},
		urls: ['https://downloadcenter.samsung.com/content/{captures.path}'],
	});
}

export default {
	'Samsung.EasySoftwareManager': samsung(
		/"filePath":"(?<path>SW\/\d+\/\d+\/Easy_Software_Manager_(?<version>[\d.]+)\.ZIP)"/i,
	),
	'Samsung.SoftwareLauncher': samsung(
		/"filePath":"(?<path>SW\/\d+\/\d+\/Software_Launcher_(?<version>[\d.]+)\.ZIP)"/i,
	),
};

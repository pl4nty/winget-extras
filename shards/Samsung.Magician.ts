export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.samsung.com/uk/support/model/MZ-V7E1T0BW/',
		regex:
			/"filePath":"(?<path>SW\/\d+\/\d+\/Samsung_Magician_Installer_Official_(?<version>\d+(?:\.\d+)+)\.exe)"/i,
	},
	urls: ['https://downloadcenter.samsung.com/content/{captures.path}'],
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.samsung.com/no/support/model/LS25HG402EUXEN/',
		regex:
			/"fileName":"SamsungDisplayManager[^"]+\.msi"[^}]*?"fileVersion":"(?<version>[^"]+)"[^}]*?"filePath":"(?<path>[^"]+\.msi)"/i,
	},
	urls: ['https://downloadcenter.samsung.com/content/{captures.path}'],
});

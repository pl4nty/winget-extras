function avision(regex: RegExp, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.avision.com/eu/shop/flatbed-scanner/fb5000/',
			regex,
		},
		urls: [
			{
				url: 'https://www.avision.com/eu/wp-content/uploads/sites/5/download-manager-files/{captures.file}',
				nestedInstallerMatches: [`${name}.exe`],
			},
		],
	});
}

export default {
	'Avision.AVScanX': avision(
		/download-manager-files\/(?<file>AVScanX_V(?<version>\d+(?:\.\d+){3})\.\d{8}\.zip)/i,
		'setup',
	),
	'Avision.ButtonManager2': avision(
		/ButtonManager V2<\/td><td>V(?<version>\d+(?:\.\d+)+)<\/td>[\s\S]*?download-manager-files\/(?<file>BM2_V\d+_\d{8}\.zip)/i,
		'Setup',
	),
	'Avision.Driver.FB5000': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.avision.com/eu/shop/flatbed-scanner/fb5000/',
			regex: /download-manager-files\/FB5000_FB5000_VB(?<version>\d+)_(?<date>\d{8})\.zip/i,
		},
		urls: [
			{
				url: 'https://www.avision.com/eu/wp-content/uploads/sites/5/download-manager-files/FB5000_FB5000_VB{version}_{captures.date}.zip',
				nestedInstallerMatches: ['setup.exe'],
			},
		],
	}),
};

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pcsupport.lenovo.com/us/en/downloads/ds102688',
		regex: /ldiag_(\d+\.\d+\.\d+)_windows_arm64\.exe/i,
	},
	urls: ['https://download.lenovo.com/pccbbs/thinkvantage_en/ldiag_{version}_windows_arm64.exe'],
});

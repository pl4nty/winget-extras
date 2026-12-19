export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pcsupport.lenovo.com/us/en/downloads/ds101291-rescue-and-smart-assistant-lmsa',
		regex:
			/https:\/\/download\.lenovo\.com\/consumer\/mobiles\/software_fix_v(?<version>[\d.]+)_setup\.exe/i,
	},
	urls: ['https://download.lenovo.com/consumer/mobiles/software_fix_v{version}_setup.exe'],
});

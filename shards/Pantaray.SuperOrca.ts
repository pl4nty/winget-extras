export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pantaray.com/msi_super_orca.html',
		regex:
			/SuperOrcaSetup\.exe<\/A><\/TD>(?:\s*<TD[^>]*>[^<]*<\/TD>){2}\s*<TD[^>]*>(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://winget.tplant.com.au/download/s/SuperOrca/{version}/SuperOrcaSetup.exe'],
});

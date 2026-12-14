export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vb-audio.com/Cable/',
		regex:
			/New Package: <A HREF="https:\/\/download\.vb-audio\.com\/Download_CABLE\/VBCABLE_Driver_Pack(?<pack>\d+)\.zip"/i,
	},
	version: '{captures.pack}.0.0',
	urls: [
		{
			url: 'https://download.vb-audio.com/Download_CABLE/VBCABLE_Driver_Pack{captures.pack}.zip',
			overrides: { Architecture: 'x64' },
			nestedInstallerMatches: ['VBCABLE_Setup_x64.exe'],
		},
	],
});

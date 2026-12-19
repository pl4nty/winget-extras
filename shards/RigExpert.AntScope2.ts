export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://rigexpert.com/files/software/Antscope/antscope2forwindows/',
		regex: /href="SetupREAntScope2-(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [
		{
			url: 'https://rigexpert.com/files/software/Antscope/antscope2forwindows/SetupREAntScope2-{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});

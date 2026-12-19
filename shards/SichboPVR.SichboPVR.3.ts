export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sichbopvr.com/en-gb/v3',
		regex: /href=["']\/releases\/SichboPVRSetup-(3(?:\.\d+)+)\.exe["']/i,
	},
	urls: ['https://sichbopvr.com/releases/SichboPVRSetup-{version}.exe'],
});

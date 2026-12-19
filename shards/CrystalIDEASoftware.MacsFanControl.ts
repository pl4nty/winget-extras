export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://crystalidea.com/macs-fan-control/download',
		regex: /Version:\s*<a[^>]*>(\d+(?:\.\d+)+)<\/a>/i,
	},
	urls: [
		'https://github.com/crystalidea/macs-fan-control/releases/download/v{version}/macsfancontrol_setup.exe',
	],
});

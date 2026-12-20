export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://ftp.mozilla.org/pub/mozilla/libraries/win32/',
		regex: /MozillaBuildSetup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://ftp.mozilla.org/pub/mozilla/libraries/win32/MozillaBuildSetup-{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});

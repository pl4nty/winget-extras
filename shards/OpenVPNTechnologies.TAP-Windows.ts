export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://build.openvpn.net/downloads/releases/',
		regex: /tap-windows-(\d+(?:\.\d+)+)-I601-Win10\.exe/i,
	},
	urls: ['https://build.openvpn.net/downloads/releases/tap-windows-{version}-I601-Win10.exe'],
});

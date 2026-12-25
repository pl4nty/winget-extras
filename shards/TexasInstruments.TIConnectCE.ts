export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://education.ti.com/en/software/details/en/13312F7CEC074A2DAFD7EE5646129839/swticonnectcesoftwareforwindows.html',
		regex: /cdn\/ti-connect\/(?<dir>[\d.]+)\/ticonnectce-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://d13g8g4x8s9rc1.cloudfront.net/downloads/files/cdn/ti-connect/{captures.dir}/TIConnectCE-{version}.msi',
		'https://d13g8g4x8s9rc1.cloudfront.net/downloads/files/cdn/ti-connect/{captures.dir}/TIConnectCE-{version}.exe',
	],
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://design.ubuntu.com/font',
		regex:
			/href="(?<url>https:\/\/assets\.ubuntu\.com\/v1\/[0-9a-f]+-ubuntu-font-family-(?<version>\d+(?:\.\d+)+)\.zip)"/i,
	},
	urls: [{ url: '{captures.url}', nestedInstallerMatches: ['UbuntuMono-'] }],
});

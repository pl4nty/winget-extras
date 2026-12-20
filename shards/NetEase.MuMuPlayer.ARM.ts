export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://adl.easebar.com/d/g/a11/c/bottom_arm',
		regex:
			/https:\/\/a11\.gdl\.netease\.com\/(?<file>MuMuARM_(?<version>\d+(?:\.\d+)+)[^"?]*\.exe)/i,
	},
	urls: [
		{ overrides: { Architecture: 'arm64' }, url: 'https://a11.gdl.netease.com/{captures.file}' },
	],
});

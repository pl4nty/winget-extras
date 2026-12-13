export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'caucasian-albanian.families.Noto Sans Caucasian Albanian.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/caucasian-albanian/releases/download/NotoSansCaucasianAlbanian-v{version}/NotoSansCaucasianAlbanian-v{version}.zip',
	],
});

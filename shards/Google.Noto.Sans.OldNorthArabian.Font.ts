export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'old-north-arabian.families.Noto Sans Old North Arabian.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/old-north-arabian/releases/download/NotoSansOldNorthArabian-v{version}/NotoSansOldNorthArabian-v{version}.zip',
	],
});

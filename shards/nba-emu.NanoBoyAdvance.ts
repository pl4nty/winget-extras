export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://codeberg.org/api/v1/repos/nba-emu/NanoBoyAdvance/releases/latest',
		path: 'tag_name',
	},
	urls: [
		'https://codeberg.org/nba-emu/NanoBoyAdvance/releases/download/v{version}/NanoBoyAdvance-Windows-x64.zip',
	],
});

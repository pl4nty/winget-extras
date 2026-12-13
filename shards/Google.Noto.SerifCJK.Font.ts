export default defineShard({
	strategy: 'github-release',
	github: { owner: 'notofonts', repo: 'noto-cjk', method: 'api-list', tagRegex: /Serif/ },
	urls: [
		'https://github.com/notofonts/noto-cjk/releases/download/{github.rawTag}/01_NotoSerifCJK.ttc.zip',
	],
});

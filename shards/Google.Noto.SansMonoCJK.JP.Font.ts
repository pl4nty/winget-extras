export default defineShard({
	strategy: 'github-release',
	github: { owner: 'notofonts', repo: 'noto-cjk', method: 'api-list', tagRegex: /Sans/ },
	urls: [
		'https://github.com/notofonts/noto-cjk/releases/download/{github.rawTag}/11_NotoSansMonoCJKjp.zip',
	],
});

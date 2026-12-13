export default defineShard({
	strategy: 'github-release',
	github: { owner: 'orioncactus', repo: 'pretendard' },
	urls: [
		'https://github.com/orioncactus/pretendard/releases/download/v{version}/Pretendard-{version}.zip',
	],
});

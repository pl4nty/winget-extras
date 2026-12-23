export default defineShard({
	strategy: 'github-release',
	github: { owner: 'naver', repo: 'd2-coding-font', method: 'api-list' },
	versionRemove: 'VER',
});

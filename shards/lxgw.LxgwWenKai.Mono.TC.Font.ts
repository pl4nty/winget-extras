export default defineShard({
	strategy: 'github-release',
	github: { owner: 'lxgw', repo: 'LxgwWenKaiTC' },
	urls: [
		'https://github.com/lxgw/LxgwWenKaiTC/releases/download/{github.rawTag}/lxgw-wenkai-tc-v{version}.zip',
	],
});

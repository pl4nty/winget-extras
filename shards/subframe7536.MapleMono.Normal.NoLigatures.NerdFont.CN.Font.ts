export default defineShard({
	strategy: 'github-release',
	github: { owner: 'subframe7536', repo: 'maple-font' },
	urls: [
		'https://github.com/subframe7536/Maple-font/releases/download/v{version}/MapleMonoNormalNL-NF-CN-unhinted.zip',
	],
});

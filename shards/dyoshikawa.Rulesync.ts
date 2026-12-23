export default defineShard({
	strategy: 'github-release',
	github: { owner: 'dyoshikawa', repo: 'rulesync' },
	urls: [
		'https://github.com/dyoshikawa/rulesync/releases/download/v{version}/rulesync-windows-x64.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'MCJack123', repo: 'craftos2' },
	urls: ['https://github.com/MCJack123/craftos2/releases/download/v{version}/CraftOS-PC-Setup.exe'],
});

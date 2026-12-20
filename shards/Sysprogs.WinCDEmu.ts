export default defineShard({
	strategy: 'github-release',
	github: { owner: 'sysprogs', repo: 'WinCDEmu' },
	urls: [
		'https://github.com/sysprogs/WinCDEmu/releases/download/v{version}/WinCDEmu-{version}.exe',
	],
});

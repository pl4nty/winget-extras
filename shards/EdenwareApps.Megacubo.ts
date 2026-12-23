export default defineShard({
	strategy: 'github-release',
	github: { owner: 'EdenwareApps', repo: 'Megacubo' },
	urls: [
		'https://github.com/EdenwareApps/Megacubo/releases/download/v{version}/Megacubo_{version}_win_x86.exe',
		'https://github.com/EdenwareApps/Megacubo/releases/download/v{version}/Megacubo_{version}_win_x64.exe',
		'https://github.com/EdenwareApps/Megacubo/releases/download/v{version}/Megacubo_{version}_win_arm64.exe',
	],
});

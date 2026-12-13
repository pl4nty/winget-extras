export default defineShard({
	strategy: 'github-release',
	github: { owner: 'windirstat', repo: 'windirstat', method: 'api-list', tagRegex: /release\/v/ },
	urls: [
		'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat_x64.msix',
		'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat_x86.msix',
		'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat_arm64.msix',
		'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat-x64.msi',
		'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat-x86.msi',
		'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat-arm64.msi',
		{
			url: 'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat.zip',
			nestedInstallerMatches: ['WinDirStat.exe'],
		},
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'es3n1n', repo: 'defendnot' },
	urls: [
		{
			url: 'https://github.com/es3n1n/defendnot/releases/download/v{version}/x86.zip',
			nestedInstallerMatches: ['defendnot-loader.exe'],
		},
		{
			url: 'https://github.com/es3n1n/defendnot/releases/download/v{version}/x64.zip',
			nestedInstallerMatches: ['defendnot-loader.exe'],
		},
		{
			url: 'https://github.com/es3n1n/defendnot/releases/download/v{version}/ARM64.zip',
			nestedInstallerMatches: ['defendnot-loader.exe'],
		},
	],
});

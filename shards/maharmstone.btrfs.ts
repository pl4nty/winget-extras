export default defineShard({
	strategy: 'github-release',
	github: { owner: 'maharmstone', repo: 'btrfs' },
	urls: [
		{
			url: 'https://github.com/maharmstone/btrfs/releases/download/v{version}/btrfs-{version}.zip',
			nestedInstallerMatches: ['mkbtrfs.exe'],
		},
	],
});

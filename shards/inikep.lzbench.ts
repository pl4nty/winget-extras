export default defineShard({
	strategy: 'github-release',
	github: { owner: 'inikep', repo: 'lzbench' },
	urls: [
		{
			url: 'https://github.com/inikep/lzbench/releases/download/v{version}/lzbench{version|.|}_windows_gcc13.zip',
			nestedInstallerMatches: ['lzbench'],
		},
	],
});

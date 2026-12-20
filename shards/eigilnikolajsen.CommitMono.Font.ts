export default defineShard({
	strategy: 'github-release',
	github: { owner: 'eigilnikolajsen', repo: 'commit-mono' },
	urls: [
		'https://github.com/eigilnikolajsen/commit-mono/releases/download/v{version}/CommitMono-{version}.zip',
	],
});

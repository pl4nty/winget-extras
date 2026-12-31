export default defineShard({
	strategy: 'github-release',
	github: { owner: 'rektdeckard', repo: 'departure-mono' },
	urls: [
		'https://github.com/rektdeckard/departure-mono/releases/download/{github.rawTag}/DepartureMono-{version}.zip',
	],
});

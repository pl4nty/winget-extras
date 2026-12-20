export default defineShard({
	strategy: 'github-release',
	github: { owner: 'Krillsson', repo: 'monitee-agent' },
	urls: [
		'https://github.com/Krillsson/monitee-agent/releases/download/{version}/sysapi_{version}.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'microsoft', repo: 'WSL' },
	urls: [
		'https://github.com/microsoft/WSL/releases/download/{version}/Microsoft.WSL_{version}.0_x64_ARM64.msixbundle',
	],
});

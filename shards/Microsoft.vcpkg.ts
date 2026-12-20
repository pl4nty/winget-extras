export default defineShard({
	strategy: 'github-release',
	github: { owner: 'microsoft', repo: 'vcpkg-tool' },
	urls: [
		'https://github.com/microsoft/vcpkg-tool/releases/download/{version}/vcpkg.exe',
		'https://github.com/microsoft/vcpkg-tool/releases/download/{version}/vcpkg-arm64.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'BeyondDimension', repo: 'SteamTools' },
	urls: [
		'https://github.com/BeyondDimension/SteamTools/releases/download/{version}/Steam++_v{version}_win_x64_jit.exe',
	],
});

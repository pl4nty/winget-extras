export default defineShard({
	strategy: 'github-release',
	github: { owner: 'lz4', repo: 'lz4' },
	urls: [
		'https://github.com/lz4/lz4/releases/download/v{version}/lz4_win32_v{version|.|_}.zip',
		'https://github.com/lz4/lz4/releases/download/v{version}/lz4_win64_v{version|.|_}.zip',
	],
});

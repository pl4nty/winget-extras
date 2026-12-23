export default defineShard({
	strategy: 'github-release',
	github: { owner: 'yuru7', repo: 'PlemolJP' },
	urls: [
		'https://github.com/yuru7/PlemolJP/releases/download/v{version}/PlemolJP_HS_v{version}.zip',
	],
});

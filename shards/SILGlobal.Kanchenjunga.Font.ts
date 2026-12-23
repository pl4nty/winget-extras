export default defineShard({
	strategy: 'github-release',
	github: { owner: 'silnrsi', repo: 'font-kanchenjunga' },
	urls: [
		'https://github.com/silnrsi/font-kanchenjunga/releases/download/v{version}/Kanchenjunga-{version}.zip',
	],
});

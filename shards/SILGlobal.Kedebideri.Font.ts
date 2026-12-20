export default defineShard({
	strategy: 'github-release',
	github: { owner: 'silnrsi', repo: 'font-kedebideri' },
	urls: [
		'https://github.com/silnrsi/font-kedebideri/releases/download/v{version}/Kedebideri-{version}.zip',
	],
});

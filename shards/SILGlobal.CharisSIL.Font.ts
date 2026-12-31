export default defineShard({
	strategy: 'github-release',
	github: { owner: 'silnrsi', repo: 'font-charis', method: 'api-list', tagRegex: /^(?=v6\.)/ },
	urls: [
		'https://github.com/silnrsi/font-charis/releases/download/{github.rawTag}/CharisSIL-{version}.zip',
	],
});

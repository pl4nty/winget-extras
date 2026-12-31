export default defineShard({
	strategy: 'github-release',
	github: { owner: 'silnrsi', repo: 'font-gentium', method: 'api-list', tagRegex: /^(?=v6\.)/ },
	urls: [
		'https://github.com/silnrsi/font-gentium/releases/download/{github.rawTag}/GentiumPlus-{version}.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'adobe-fonts', repo: 'source-serif', tagRegex: /R$/ },
	urls: [
		'https://github.com/adobe-fonts/source-serif/releases/download/{github.rawTag}/source-serif-{version}_Desktop.zip',
	],
});

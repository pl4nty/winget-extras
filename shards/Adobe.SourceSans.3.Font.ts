export default defineShard({
	strategy: 'github-release',
	github: { owner: 'adobe-fonts', repo: 'source-sans', tagRegex: /R$/ },
	urls: [
		'https://github.com/adobe-fonts/source-sans/releases/download/{github.rawTag}/OTF-source-sans-{github.rawTag}.zip',
	],
});

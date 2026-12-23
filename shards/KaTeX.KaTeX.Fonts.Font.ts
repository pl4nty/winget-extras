export default defineShard({
	strategy: 'github-release',
	github: { owner: 'KaTeX', repo: 'KaTeX' },
	urls: ['https://github.com/KaTeX/KaTeX/releases/download/v{version}/katex.zip'],
});

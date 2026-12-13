export default defineShard({
	strategy: 'github-release',
	github: { owner: 'ryanoasis', repo: 'nerd-fonts' },
	urls: [
		'https://github.com/ryanoasis/nerd-fonts/releases/download/v{version}/AtkinsonHyperlegibleMono.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'cormullion', repo: 'juliamono' },
	urls: ['https://github.com/cormullion/juliamono/releases/download/v{version}/JuliaMono.zip'],
});

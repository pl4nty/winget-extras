export default defineShard({
	strategy: 'github-release',
	github: { owner: 'soner-boztas', repo: 'installforge' },
	urls: ['https://github.com/soner-boztas/installforge/releases/download/v{version}/IFInst.exe'],
});

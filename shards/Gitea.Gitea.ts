export default defineShard({
	strategy: 'json',
	json: { url: 'https://dl.gitea.com/gitea/version.json', path: 'latest.version' },
	urls: [
		'https://dl.gitea.com/gitea/{version}/gitea-{version}-windows-amd64.exe',
		'https://dl.gitea.com/gitea/{version}/gitea-{version}-windows-arm64.exe',
	],
});

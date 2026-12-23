export default defineShard({
	strategy: 'github-release',
	github: { owner: 'source-foundry', repo: 'Hack' },
	urls: [
		'https://github.com/source-foundry/Hack/releases/download/v{version}/Hack-v{version}-ttf.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'go-gost', repo: 'gost' },
	urls: [
		'https://github.com/go-gost/gost/releases/download/v{version}/gost_{version}_windows_386.zip',
		'https://github.com/go-gost/gost/releases/download/v{version}/gost_{version}_windows_amd64.zip',
		'https://github.com/go-gost/gost/releases/download/v{version}/gost_{version}_windows_arm64.zip',
	],
});

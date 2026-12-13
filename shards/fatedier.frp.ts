export default defineShard({
	strategy: 'github-release',
	github: { owner: 'fatedier', repo: 'frp' },
	urls: [
		'https://github.com/fatedier/frp/releases/download/v{version}/frp_{version}_windows_amd64.zip',
		'https://github.com/fatedier/frp/releases/download/v{version}/frp_{version}_windows_arm64.zip',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'ralish', repo: 'CertUiExts', method: 'api-list', kind: 'prerelease' },
	urls: [
		'https://github.com/ralish/CertUiExts/releases/download/v{version}/CertUiExts-v{version}-x86.zip',
		'https://github.com/ralish/CertUiExts/releases/download/v{version}/CertUiExts-v{version}-x64.zip',
		'https://github.com/ralish/CertUiExts/releases/download/v{version}/CertUiExts-v{version}-ARM64.zip',
	],
});

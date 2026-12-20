export default defineShard({
	strategy: 'github-release',
	github: { owner: 'puhitaku', repo: 'mtplvcap' },
	urls: [
		'https://github.com/puhitaku/mtplvcap/releases/download/v{version}/mtplvcap_windows_amd64.zip',
	],
});

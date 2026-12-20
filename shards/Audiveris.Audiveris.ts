export default defineShard({
	strategy: 'github-release',
	github: { owner: 'Audiveris', repo: 'audiveris' },
	urls: [
		'https://github.com/Audiveris/audiveris/releases/download/{version}/Audiveris-{version}-windows-x86_64.msi',
	],
});

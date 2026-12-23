export default defineShard({
	strategy: 'github-release',
	github: { owner: 'composer', repo: 'windows-setup' },
	urls: ['https://getcomposer.org/Composer-Setup.exe'],
	releaseNotes: { source: 'github' },
	replace: true,
});

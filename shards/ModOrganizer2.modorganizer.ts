export default defineShard({
	strategy: 'github-release',
	github: { owner: 'ModOrganizer2', repo: 'modorganizer' },
	urls: [
		'https://github.com/ModOrganizer2/modorganizer/releases/download/v{version}/Mod.Organizer-{version}.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'RedHatOfficial', repo: 'Overpass' },
	urls: [
		'https://github.com/RedHatOfficial/Overpass/releases/download/{github.rawTag}/overpass-{version}.zip',
	],
});

export default defineShard({
	strategy: 'github-commit',
	github: {
		owner: 'googlefonts',
		repo: 'RedHatFont',
		branch: 'master',
		path: 'fonts/Mono/RedHatMono/otf',
	},
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/RedHatFont/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/Mono/RedHatMono/otf/RedHatMono-'],
		},
	],
});

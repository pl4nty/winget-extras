const sans = defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://github.com/mozilla/Fira/tags.atom',
		regex: /releases\/tag\/(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://github.com/mozilla/Fira/archive/refs/tags/{version}.zip'],
});

export default {
	'Mozilla.Fira.Mono.Font': defineShard({
		strategy: 'github-commit',
		github: { owner: 'mozilla', repo: 'Fira', path: 'otf' },
		version: { source: 'fontVersion' },
		urls: [
			{
				url: 'https://github.com/mozilla/Fira/archive/{github.commit}.zip',
				nestedInstallerMatches: ['otf/FiraMono-'],
			},
		],
		state: { source: 'value', value: '{github.commit}' },
	}),
	'Mozilla.Fira.Sans.Condensed.Font': sans,
	'Mozilla.Fira.Sans.Font': sans,
};

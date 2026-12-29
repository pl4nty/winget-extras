export default {
	'Google.AtkinsonHyperlegible.Mono.Font': defineShard({
		strategy: 'github-commit',
		github: { owner: 'googlefonts', repo: 'atkinson-hyperlegible-next-mono', path: 'fonts/otf' },
		version: { source: 'fontVersion' },
		urls: [
			{
				url: 'https://github.com/googlefonts/atkinson-hyperlegible-next-mono/archive/{github.commit}.zip',
				nestedInstallerMatches: ['fonts/otf/AtkinsonHyperlegibleMono-'],
			},
		],
		state: { source: 'value', value: '{github.commit}' },
	}),
	'Google.AtkinsonHyperlegible.Next.Font': defineShard({
		strategy: 'github-commit',
		github: { owner: 'googlefonts', repo: 'atkinson-hyperlegible-next', path: 'fonts/otf' },
		version: { source: 'fontVersion' },
		urls: [
			{
				url: 'https://github.com/googlefonts/atkinson-hyperlegible-next/archive/{github.commit}.zip',
				nestedInstallerMatches: ['fonts/otf/AtkinsonHyperlegibleNext-'],
			},
		],
		state: { source: 'value', value: '{github.commit}' },
	}),
};

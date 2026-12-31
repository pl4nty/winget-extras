// The same release ZIP contains separate upright and italic pairs for both families.
const roboto = defineShard({
	strategy: 'github-release',
	github: { owner: 'googlefonts', repo: 'roboto-3-classic' },
	urls: [
		'https://github.com/googlefonts/roboto-3-classic/releases/download/{github.rawTag}/Roboto_v{version}.zip',
	],
});

export default {
	'Google.Roboto.Font': roboto,
	'Google.Roboto.Condensed.Font': roboto,
	'Google.Roboto.Flex.Font': defineShard({
		strategy: 'github-release',
		github: { owner: 'googlefonts', repo: 'roboto-flex' },
		urls: [
			'https://github.com/googlefonts/roboto-flex/releases/download/{github.rawTag}/roboto-flex-fonts.zip',
		],
	}),
	'Google.Roboto.Mono.Font': defineShard({
		strategy: 'github-release',
		github: { owner: 'googlefonts', repo: 'RobotoMono' },
		urls: ['https://github.com/googlefonts/RobotoMono/archive/refs/tags/{github.rawTag}.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://github.com/googlefonts/RobotoMono/releases/tag/{github.rawTag}',
		},
	}),
	'Google.Roboto.Serif.Font': defineShard({
		strategy: 'github-release',
		github: { owner: 'googlefonts', repo: 'roboto-serif' },
		urls: [
			'https://github.com/googlefonts/roboto-serif/releases/download/{github.rawTag}/RobotoSerifFonts-v{version}.zip',
		],
	}),
	'Google.Roboto.Slab.Font': defineShard({
		strategy: 'github-commit',
		github: {
			owner: 'googlefonts',
			repo: 'robotoslab',
			branch: 'main',
			path: 'fonts/variable/RobotoSlab%5Bwght%5D.ttf',
		},
		version: { source: 'fontVersion' },
		urls: [
			'https://github.com/googlefonts/robotoslab/raw/{github.commit}/fonts/variable/RobotoSlab%5Bwght%5D.ttf',
		],
		state: { source: 'value', value: '{github.commit}' },
	}),
};

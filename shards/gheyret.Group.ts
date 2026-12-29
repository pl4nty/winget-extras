export default {
	'gheyret.UKIJTuz.Font': defineShard({
		strategy: 'github-release',
		github: { owner: 'gheyret', repo: 'UyghurEditPP' },
		version: { source: 'fontVersion' },
		urls: [
			{
				url: 'https://github.com/gheyret/UyghurEditPP/releases/download/{github.rawTag}/UyghurEditPP.zip',
				nestedInstallerMatches: ['UKIJTuz.ttf'],
			},
		],
		state: { source: 'value', value: '{github.rawTag}' },
	}),
	'gheyret.UyghurEditPP': defineShard({
		strategy: 'github-release',
		github: { owner: 'gheyret', repo: 'UyghurEditPP' },
		urls: ['https://github.com/gheyret/UyghurEditPP/releases/download/{version}/UyghurEditPP.zip'],
	}),
};

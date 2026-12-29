function iAWriter(path: string) {
	return defineShard({
		strategy: 'github-commit',
		github: { owner: 'iaolo', repo: 'iA-Fonts', path: `iA Writer ${path}` },
		version: { source: 'fontVersion' },
		urls: [
			{
				url: 'https://github.com/iaolo/iA-Fonts/archive/{github.commit}.zip',
				nestedInstallerMatches: [`iA Writer ${path}/`],
			},
		],
		state: { source: 'value', value: '{github.commit}' },
	});
}

export default {
	'InformationArchitects.iAWriter.Duo.Font': iAWriter('Duo'),
	'InformationArchitects.iAWriter.Mono.Font': iAWriter('Mono'),
	'InformationArchitects.iAWriter.Quattro.Font': iAWriter('Quattro'),
};

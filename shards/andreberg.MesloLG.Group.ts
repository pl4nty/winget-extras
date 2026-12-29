function mesloLG(file: string, name: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://raw.githubusercontent.com/andreberg/Meslo-Font/master/README.textile',
			regex: /\nv(\d+(?:\.\d+)+)\r?\n/i,
		},
		version: { source: 'fontVersion' },
		urls: [
			{
				url: `https://github.com/andreberg/Meslo-Font/raw/refs/tags/v{version}/dist/v{version}/Meslo%20LG%${file}20v{version}.zip`,
				nestedInstallerMatches: [`${name}-Regular`],
			},
		],
		state: { source: 'value', value: '{version}' },
	});
}

export default {
	'andreberg.MesloLG.DZ.Font': mesloLG('20DZ%', 'MesloLGLDZ'),
	'andreberg.MesloLG.Font': mesloLG('', 'MesloLGL'),
};

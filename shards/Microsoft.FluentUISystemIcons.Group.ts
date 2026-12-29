function fluentUISystemIcons(file: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://github.com/microsoft/fluentui-system-icons/tags.atom',
			regex: /releases\/tag\/(\d+(?:\.\d+)+)"/i,
		},
		urls: [
			`https://github.com/microsoft/fluentui-system-icons/raw/refs/tags/{version}/fonts/FluentSystemIcons-${file}.ttf`,
		],
	});
}

export default {
	'Microsoft.FluentUISystemIcons.Filled.Font': fluentUISystemIcons('Filled'),
	'Microsoft.FluentUISystemIcons.Light.Font': fluentUISystemIcons('Light'),
	'Microsoft.FluentUISystemIcons.Regular.Font': fluentUISystemIcons('Regular'),
	'Microsoft.FluentUISystemIcons.Resizable.Font': fluentUISystemIcons('Resizable'),
};

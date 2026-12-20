export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.com/api/v4/projects/69949446/releases?per_page=1',
		path: '0.tag_name',
	},
	urls: [
		'https://gitlab.com/api/v4/projects/69949446/packages/generic/firedragon/v{version}/firedragon-v{version}-win32-x64.exe',
	],
});

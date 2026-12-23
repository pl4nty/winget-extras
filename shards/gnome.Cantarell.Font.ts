export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.gnome.org/api/v4/projects/1070/releases?per_page=1',
		path: '0.tag_name',
	},
	urls: [
		'https://gitlab.gnome.org/api/v4/projects/1070/packages/generic/cantarell-fonts/{version}/Cantarell-{version}-just-the-fonts.zip',
	],
});

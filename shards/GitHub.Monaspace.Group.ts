function monaspace(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: { owner: 'githubnext', repo: 'monaspace' },
		urls: [
			`https://github.com/githubnext/monaspace/releases/download/v{version}/monaspace-${file}-v{version}.zip`,
		],
	});
}

export default {
	'GitHub.Monaspace.Font': monaspace('static'),
	'GitHub.Monaspace.NerdFont.Font': monaspace('nerdfonts'),
};

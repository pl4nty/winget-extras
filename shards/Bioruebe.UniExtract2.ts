export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bioruebe',
		repo: 'UniExtract2',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^UniExtract.*\.zip$/i,
	},
});

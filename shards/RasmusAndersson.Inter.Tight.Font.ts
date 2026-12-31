export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rsms',
		repo: 'inter-gf-tight',
		method: 'api-latest',
		assetRegex: /^InterTight-.*\.zip$/,
	},
});

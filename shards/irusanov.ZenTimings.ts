export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'irusanov',
		repo: 'ZenTimings',
		method: 'api-sort',
		assetRegex: /^ZenTimings_v[0-9]+(?:\.[0-9]+)*\.zip$/i,
	},
});

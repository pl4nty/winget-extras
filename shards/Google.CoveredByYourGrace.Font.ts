export default defineShard({
	strategy: 'github-commit',
	github: {
		owner: 'google',
		repo: 'fonts',
		branch: 'main',
		path: 'ofl/coveredbyyourgrace/CoveredByYourGrace.ttf',
	}, // The font has no usable version field. Use the date of the file commit.
	version: async ({ github }) => {
		const { data } = await Anthelion.github.rest.repos.getCommit({
			owner: 'google',
			repo: 'fonts',
			ref: github.commit,
		});
		const date = data.commit.committer?.date;
		if (!date) throw new Error('Missing commit date');
		return date.slice(0, 10).replaceAll('-', '.');
	},
	urls: [
		'https://github.com/google/fonts/raw/{github.commit}/ofl/coveredbyyourgrace/CoveredByYourGrace.ttf',
	],
});

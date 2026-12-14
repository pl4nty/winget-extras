// VictorMonoAll.zip only exists on master (release tags carry no assets), so
// track package.json and pin the URL to its latest commit.
export default defineShard({
	strategy: async () => {
		const sha = await Anthelion.getLatestFileCommit({
			owner: 'rubjo',
			repo: 'victor-mono',
			path: 'package.json',
		});

		const { version } = await Anthelion.ky(
			`https://raw.githubusercontent.com/rubjo/victor-mono/${sha}/package.json`,
		).json<{ version: string }>();
		return { version, data: sha };
	},
	urls: ['https://github.com/rubjo/victor-mono/raw/{data}/public/VictorMonoAll.zip'],
});

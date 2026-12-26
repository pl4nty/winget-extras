const repository = { owner: 'wheremyfoodat', repo: 'Panda3DS' };

export default defineShard({
	strategy: async () => {
		// Both frontends publish "Windows executable". Match nightly.link's Qt
		// workflow and use the built commit even when master has moved ahead.
		const { actions, repos } = Anthelion.github.rest;
		const {
			data: {
				workflow_runs: [run],
			},
		} = await actions.listWorkflowRuns({
			...repository,
			workflow_id: 'Qt_Build.yml',
			branch: 'master',
			status: 'success',
			per_page: 1,
		});
		if (!run) throw new Error('No successful Qt build on master');

		const {
			data: { artifacts },
		} = await actions.listWorkflowRunArtifacts({
			...repository,
			run_id: run.id,
		});
		const artifact = artifacts.find(
			({ name, expired }) => name === 'Windows executable' && !expired,
		);
		if (!artifact) throw new Error('No Windows executable in the latest Qt build');

		const { data: tags } = await repos.listTags({ ...repository, per_page: 100 });
		const latest = tags
			.filter(({ name }) => /^v\d+(?:\.\d+)*$/.test(name))
			.sort((a, b) => Anthelion.compareVersions(b.name.slice(1), a.name.slice(1)))[0];
		if (!latest) throw new Error('No numeric Panda3DS release tag');

		// CMake omits the revision when the build is exactly on a tag.
		const tag = latest.name.slice(1);
		const version = latest.commit.sha === run.head_sha ? tag : `${tag}.${run.head_sha.slice(0, 7)}`;
		return { version, data: String(artifact.id) };
	},
	urls: [
		'https://nightly.link/wheremyfoodat/Panda3DS/workflows/Qt_Build/master/Windows%20executable.zip',
	],
	state: ({ data }) => data,
});

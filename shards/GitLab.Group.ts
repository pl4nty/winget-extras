function gitLab(file: string) {
	return defineShard({
		strategy: 'static',
		version: { source: 'fontVersion' },
		urls: [`https://gitlab-org.gitlab.io/frontend/fonts/fonts/${file}.ttf`],
		state: {
			source: 'response-header',
			url: `https://gitlab-org.gitlab.io/frontend/fonts/fonts/${file}.ttf`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'GitLab.Mono.Regular.Font': gitLab('GitLabMono'),
	'GitLab.Sans.Regular.Font': gitLab('GitLabSans'),
};

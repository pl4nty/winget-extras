export default defineShard({
	strategy: 'static',
	version: { source: 'fontVersion' },
	urls: ['https://gitlab-org.gitlab.io/frontend/fonts/fonts/GitLabMono.ttf'],
	state: {
		source: 'response-header',
		url: 'https://gitlab-org.gitlab.io/frontend/fonts/fonts/GitLabMono.ttf',
		header: 'etag',
	},
	replace: true,
});

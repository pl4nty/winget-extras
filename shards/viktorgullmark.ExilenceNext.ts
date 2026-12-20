export default defineShard({
	strategy: 'github-release',
	github: { owner: 'viktorgullmark', repo: 'exilence-next' },
	urls: [
		'https://github.com/viktorgullmark/exilence-next/releases/download/v{version}/Exilence-Next-Setup-{version}.exe',
	],
});

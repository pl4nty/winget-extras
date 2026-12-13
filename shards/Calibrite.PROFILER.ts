export default defineShard({
	strategy: 'github-release',
	github: { owner: 'LUMESCA', repo: 'calibrite-profiler-releases' },
	urls: [
		'https://github.com/LUMESCA/calibrite-profiler-releases/releases/download/v{version}/calibrite-PROFILER-Setup-{version}.exe',
	],
});

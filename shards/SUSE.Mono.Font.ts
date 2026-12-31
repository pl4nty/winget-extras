export default defineShard({
	strategy: 'github-release',
	github: { owner: 'SUSE', repo: 'suse-font' },
	urls: [
		'https://github.com/SUSE/suse-font/releases/download/{github.rawTag}/suse-font-v{version}.zip',
	],
});

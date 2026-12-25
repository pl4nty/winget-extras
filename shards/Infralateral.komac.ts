export default defineShard({
	strategy: 'github-release',
	github: { owner: 'Infralateral', repo: 'komac' },
	urls: [
		'https://github.com/Infralateral/komac/releases/download/v{version}/komac-{version}-x86_64-pc-windows-msvc.exe',
		'https://github.com/Infralateral/komac/releases/download/v{version}/komac-{version}-aarch64-pc-windows-msvc.exe',
	],
});

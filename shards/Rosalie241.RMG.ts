export default defineShard({
	strategy: 'github-release',
	github: { owner: 'Rosalie241', repo: 'RMG' },
	urls: [
		'https://github.com/Rosalie241/RMG/releases/download/v{version}/RMG-Setup-Windows64-v{version}.exe',
		{
			url: 'https://github.com/Rosalie241/RMG/releases/download/v{version}/RMG-Portable-Windows64-v{version}.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'xupefei', repo: 'Locale-Emulator' },
	urls: [
		'https://github.com/xupefei/Locale-Emulator/releases/download/v{version}/Locale.Emulator.{version}.zip',
	],
});

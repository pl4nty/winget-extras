export default defineShard({
	strategy: 'github-release',
	github: { owner: 'microsoft', repo: 'FactoryOrchestrator' },
	urls: [
		'https://github.com/microsoft/FactoryOrchestrator/releases/download/v{version}/Microsoft.FactoryOrchestrator.App_8wekyb3d8bbwe.msixbundle',
	],
});

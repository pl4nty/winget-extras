export default defineShard({
	strategy: 'github-release',
	github: { owner: 'microsoft', repo: 'accessibility-insights-windows' },
	urls: [
		'https://github.com/microsoft/accessibility-insights-windows/releases/download/{github.rawTag}/AccessibilityInsights.msi',
	],
	version: '{version|.01|.1}',
});

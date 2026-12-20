export default defineShard({
	strategy: 'github-release',
	github: { owner: 'microsoft', repo: 'Skeena-Indigenous-Typeface' },
	urls: [
		'https://github.com/microsoft/Skeena-Indigenous-Typeface/releases/download/v{version}/fonts.zip',
	],
});

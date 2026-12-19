export default defineShard({
	strategy: 'tauri',
	tauri: { url: 'https://enkregnskap.no/last-ned/latest.json' },
	replace: true,
});

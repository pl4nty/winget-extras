export default defineShard({
	strategy: 'page-match',
	pageMatch: { url: 'https://aimp.ru/?do=download&os=windows', regex: /v(\d+(?:\.\d+)+)\s+\(\d/i },
	urls: [
		'https://aimp.ru/files/desktop/builds/aimp_{version}_w64.exe',
		'https://aimp.ru/files/desktop/builds/aimp_{version}_w32.exe',
	],
});

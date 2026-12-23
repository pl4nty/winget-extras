export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.binaryfortress.com/Data/Download/?package=notepadreplacer'],
		regex: /\/NotepadReplacerSetup-(\d+(?:\.\d+)*[a-z]?)\.exe/i,
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ghostscript.com/releases/index.html',
		regex: /Ghostscript (\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://github.com/ArtifexSoftware/ghostpdl-downloads/releases/download/gs{version|.|}/gs{version|.|}w64.exe',
		'https://github.com/ArtifexSoftware/ghostpdl-downloads/releases/download/gs{version|.|}/gs{version|.|}w32.exe',
	],
});

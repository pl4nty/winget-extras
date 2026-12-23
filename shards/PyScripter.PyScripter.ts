export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'pyscripter',
		regex: /\/PyScripter-(\d+(?:\.\d+)+)-x(?:86|64)-Setup\.exe(?:[?#]|$)/i,
	},
	urls: [
		'https://sourceforge.net/projects/pyscripter/files/PyScripter-{version}-x86-Setup.exe/download',
		'https://sourceforge.net/projects/pyscripter/files/PyScripter-{version}-x64-Setup.exe/download',
		'https://sourceforge.net/projects/pyscripter/files/PyScripter-{version}-x86.zip/download',
		'https://sourceforge.net/projects/pyscripter/files/PyScripter-{version}-x64.zip/download',
	],
});

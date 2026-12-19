export default defineShard({
	strategy: 'sourceforge',
	sourceforge: { project: 'wmrx00', method: 'rss', file: 'WSDL-{version}-Installer.exe' },
	urls: [
		'https://sourceforge.net/projects/wmrx00/files/1.%20Windows%20Install/{version}/WSDL-{version}-Installer.exe/download',
	],
});

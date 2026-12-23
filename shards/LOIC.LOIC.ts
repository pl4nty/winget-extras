export default defineShard({
	strategy: 'sourceforge',
	sourceforge: { project: 'loic', regex: /\/LOIC-(\d+(?:\.\d+)+)-binary\.zip(?:[?#]|$)/i },
	urls: [
		'https://sourceforge.net/projects/loic/files/loic/loic-{version}/LOIC-{version}-binary.zip/download',
	],
});

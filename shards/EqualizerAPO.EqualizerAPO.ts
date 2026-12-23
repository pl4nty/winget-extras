export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'equalizerapo',
		regex: /\/EqualizerAPO-(?:x86|x64|arm64)-(\d+(?:\.\d+)+)\.exe(?:[?#]|$)/i,
	},
	urls: [
		'https://sourceforge.net/projects/equalizerapo/files/{version}/EqualizerAPO-x86-{version}.exe/download',
		'https://sourceforge.net/projects/equalizerapo/files/{version}/EqualizerAPO-x64-{version}.exe/download',
		'https://sourceforge.net/projects/equalizerapo/files/{version}/EqualizerAPO-ARM64-{version}.exe/download',
	],
});

export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		project: 'screenruler',
		regex: /\/ScreenRuler-v\.(\d+(?:\.\d+)+)-Portable\.zip(?:[?#]|$)/i,
	},
	urls: [
		'https://downloads.sourceforge.net/project/screenruler/v.{version}/ScreenRuler-v.{version}-Portable.zip',
	],
});

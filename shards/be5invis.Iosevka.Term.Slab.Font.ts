export default defineShard({
	strategy: 'github-release',
	github: { owner: 'be5invis', repo: 'Iosevka' },
	urls: [
		'https://github.com/be5invis/Iosevka/releases/download/v{version}/SuperTTC-SGr-IosevkaTermSlab-{version}.zip',
	],
});

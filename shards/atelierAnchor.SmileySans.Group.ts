const smileySans = defineShard({
	strategy: 'github-release',
	github: { owner: 'atelier-anchor', repo: 'smiley-sans' },
	urls: [
		'https://github.com/atelier-anchor/smiley-sans/releases/download/v{version}/smiley-sans-v{version}.zip',
	],
});

export default {
	'atelierAnchor.SmileySans.OTF.Font': smileySans,
	'atelierAnchor.SmileySans.TTF.Font': smileySans,
};

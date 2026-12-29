const geist = defineShard({
	strategy: 'github-release',
	github: { owner: 'vercel', repo: 'geist-font' },
	urls: [
		'https://github.com/vercel/geist-font/releases/download/{github.rawTag}/geist-font-v{version}.zip',
	],
});

export default {
	'Vercel.Geist.Mono.Font': geist,
	'Vercel.Geist.Sans.Font': geist,
};

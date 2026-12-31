export default {
	'Google.BIZ.UDGothic.Font': defineShard({
		strategy: 'github-release',
		github: { owner: 'googlefonts', repo: 'morisawa-biz-ud-gothic' },
		urls: [
			'https://github.com/googlefonts/morisawa-biz-ud-gothic/releases/download/{github.rawTag}/morisawa-biz-ud-gothic-fonts.zip',
		],
	}),
	'Google.BIZ.UDMincho.Font': defineShard({
		strategy: 'github-release',
		github: { owner: 'googlefonts', repo: 'morisawa-biz-ud-mincho' },
		urls: [
			'https://github.com/googlefonts/morisawa-biz-ud-mincho/releases/download/{github.rawTag}/morisawa-biz-ud-mincho-fonts.zip',
		],
	}),
	'Google.BIZ.UDPGothic.Font': defineShard({
		strategy: 'github-release',
		github: { owner: 'googlefonts', repo: 'morisawa-biz-ud-gothic' },
		urls: [
			'https://github.com/googlefonts/morisawa-biz-ud-gothic/releases/download/{github.rawTag}/morisawa-biz-ud-gothic-fonts.zip',
		],
	}),
	'Google.BIZ.UDPMincho.Font': defineShard({
		strategy: 'github-release',
		github: { owner: 'googlefonts', repo: 'morisawa-biz-ud-mincho' },
		urls: [
			'https://github.com/googlefonts/morisawa-biz-ud-mincho/releases/download/{github.rawTag}/morisawa-biz-ud-mincho-fonts.zip',
		],
	}),
};

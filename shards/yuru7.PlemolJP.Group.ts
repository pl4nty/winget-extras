function plemolJP(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: { owner: 'yuru7', repo: 'PlemolJP' },
		urls: [
			`https://github.com/yuru7/PlemolJP/releases/download/v{version}/PlemolJP_${file}v{version}.zip`,
		],
	});
}

export default {
	'yuru7.PlemolJP.Font': plemolJP(''),
	'yuru7.PlemolJP.HiddenSpace.Font': plemolJP('HS_'),
	'yuru7.PlemolJP.NerdFont.Font': plemolJP('NF_'),
};

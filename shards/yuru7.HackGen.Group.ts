function hackGen(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: { owner: 'yuru7', repo: 'HackGen' },
		urls: [
			`https://github.com/yuru7/HackGen/releases/download/v{version}/HackGen_${file}v{version}.zip`,
		],
	});
}

export default {
	'yuru7.HackGen.Font': hackGen(''),
	'yuru7.HackGen.NerdFont.Font': hackGen('NF_'),
};

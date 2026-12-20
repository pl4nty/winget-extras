function mapleMono(asset: string) {
	return defineShard({
		strategy: 'github-release',
		github: { owner: 'subframe7536', repo: 'maple-font' },
		urls: [`https://github.com/subframe7536/Maple-font/releases/download/v{version}/${asset}.zip`],
	});
}

export default {
	'subframe7536.MapleMono.CN.Font': mapleMono('MapleMono-CN-unhinted'),
	'subframe7536.MapleMono.Font': mapleMono('MapleMono-Variable'),
	'subframe7536.MapleMono.NerdFont.CN.Font': mapleMono('MapleMono-NF-CN-unhinted'),
	'subframe7536.MapleMono.NerdFont.Font': mapleMono('MapleMono-NF-unhinted'),
	'subframe7536.MapleMono.NoLigatures.CN.Font': mapleMono('MapleMonoNL-CN-unhinted'),
	'subframe7536.MapleMono.NoLigatures.Font': mapleMono('MapleMonoNL-Variable'),
	'subframe7536.MapleMono.NoLigatures.NerdFont.CN.Font': mapleMono('MapleMonoNL-NF-CN-unhinted'),
	'subframe7536.MapleMono.NoLigatures.NerdFont.Font': mapleMono('MapleMonoNL-NF-unhinted'),
	'subframe7536.MapleMono.Normal.CN.Font': mapleMono('MapleMonoNormal-CN-unhinted'),
	'subframe7536.MapleMono.Normal.Font': mapleMono('MapleMonoNormal-Variable'),
	'subframe7536.MapleMono.Normal.NerdFont.CN.Font': mapleMono('MapleMonoNormal-NF-CN-unhinted'),
	'subframe7536.MapleMono.Normal.NerdFont.Font': mapleMono('MapleMonoNormal-NF-unhinted'),
	'subframe7536.MapleMono.Normal.NoLigatures.CN.Font': mapleMono('MapleMonoNormalNL-CN-unhinted'),
	'subframe7536.MapleMono.Normal.NoLigatures.Font': mapleMono('MapleMonoNormalNL-Variable'),
	'subframe7536.MapleMono.Normal.NoLigatures.NerdFont.CN.Font': mapleMono(
		'MapleMonoNormalNL-NF-CN-unhinted',
	),
	'subframe7536.MapleMono.Normal.NoLigatures.NerdFont.Font': mapleMono(
		'MapleMonoNormalNL-NF-unhinted',
	),
};

function iosevka(asset: string) {
	return defineShard({
		strategy: 'github-release',
		github: { owner: 'be5invis', repo: 'Iosevka' },
		urls: [`https://github.com/be5invis/Iosevka/releases/download/v{version}/${asset}.zip`],
	});
}

export default {
	'be5invis.Iosevka.Aile.Font': iosevka('SuperTTC-IosevkaAile-{version}'),
	'be5invis.Iosevka.Curly.Font': iosevka('SuperTTC-IosevkaCurly-{version}'),
	'be5invis.Iosevka.Curly.Slab.Font': iosevka('SuperTTC-IosevkaCurlySlab-{version}'),
	'be5invis.Iosevka.Etoile.Font': iosevka('SuperTTC-IosevkaEtoile-{version}'),
	'be5invis.Iosevka.Font': iosevka('SuperTTC-Iosevka-{version}'),
	'be5invis.Iosevka.SS03.Font': iosevka('SuperTTC-IosevkaSS03-{version}'),
	'be5invis.Iosevka.SS04.Font': iosevka('SuperTTC-IosevkaSS04-{version}'),
	'be5invis.Iosevka.SS05.Font': iosevka('SuperTTC-IosevkaSS05-{version}'),
	'be5invis.Iosevka.SS07.Font': iosevka('SuperTTC-IosevkaSS07-{version}'),
	'be5invis.Iosevka.SS08.Font': iosevka('SuperTTC-IosevkaSS08-{version}'),
	'be5invis.Iosevka.SS09.Font': iosevka('SuperTTC-IosevkaSS09-{version}'),
	'be5invis.Iosevka.SS12.Font': iosevka('SuperTTC-IosevkaSS12-{version}'),
	'be5invis.Iosevka.SS14.Font': iosevka('SuperTTC-IosevkaSS14-{version}'),
	'be5invis.Iosevka.SS15.Font': iosevka('SuperTTC-IosevkaSS15-{version}'),
	'be5invis.Iosevka.SS16.Font': iosevka('SuperTTC-IosevkaSS16-{version}'),
	'be5invis.Iosevka.Slab.Font': iosevka('SuperTTC-IosevkaSlab-{version}'),
	'be5invis.Iosevka.Term.Slab.Font': iosevka('SuperTTC-SGr-IosevkaTermSlab-{version}'),
};

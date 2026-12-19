export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.larsondavis.com/product-support/software/g4-ld-utility',
		regex: /G4Setup_v(?<version>\d+\.\d+\.\d+)_x64\.zip/i,
	},
	version: { source: 'product' },
	state: { source: 'value', value: '{version}' },
	urls: [
		{
			url: 'https://www.larsondavis.com/ContentStore/mktg/LD_Software/G4Setup_v{version}_x64.zip',
			nestedInstallerMatches: ['G4Setup'],
		},
	],
});

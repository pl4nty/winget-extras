const url = 'https://downloads.wdc.com/acronis/AcronisTrueImageWD_WIN.zip';
const installer = { url, nestedInstallerMatches: ['AcronisTrueImageWD_WIN.exe'] };

export default defineShard({
	strategy: async () => {
		const state = (await Anthelion.ky.head(url)).headers.get('etag');
		if (!state) {
			throw new Error('No ETag header found');
		}

		// Skip the ~1 GB ZIP when Anthelion will skip this update.
		if (
			await Anthelion.isStateMatching({
				packageIdentifier: 'Acronis.TrueImage.WD',
				state,
				ignoreQuotes: true,
			})
		) {
			return { version: { source: 'product' }, data: { state } };
		}

		// The exe's string table writes its version with commas (30,0,1,42752), which komac takes verbatim
		const { versions } = await Anthelion.komac.analyzeInstaller(installer);
		if (!versions.product) {
			throw new Error('No ProductVersion found');
		}

		return { version: versions.product.replaceAll(/\s*,\s*/g, '.'), data: { state } };
	},
	urls: [installer],
	state: ({ data }) => data.state,
});

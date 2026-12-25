export default defineShard({
	strategy: async () => {
		const response = await Anthelion.ky('https://radiosky.com/skypipeishere.html').catch(() =>
			Anthelion.ky('https://www.radiosky.com/skypipeishere.html'),
		);
		const page = await response.text();
		const {
			groups: [file, version],
		} = Anthelion.match(page, /(RSPII_Install_(\d+(?:_\d+)+)\.exe)/);

		return {
			version: version!.replaceAll('_', '.'),
			data: new URL(`/skypipe/${file}`, response.url).href,
		};
	},
	urls: ({ data }) => [data],
});

export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'worproject',
			repo: 'dldserv-mirror',
		});
		const urls = release.urls().filter((url) => url.includes('WoR-Boot-Mounter_Release'));

		const {
			groups: [version],
		} = Anthelion.match(urls[0]!, /WoR-Boot-Mounter_Release_(\d+(?:\.\d+)+)\.zip$/i);
		return { version: version!, data: urls };
	},
	urls: ({ data }) => data,
});

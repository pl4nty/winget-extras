// Release tags contain slashes (e.g. 2.042R-u/1.062R-i/1.026R-vf), so take the
// TTF asset straight from the release and parse the upright version from it.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'adobe-fonts',
			repo: 'source-code-pro',
		});
		const version = Anthelion.match(release.rawTag, /^(\d+(?:\.\d+)+)R/).groups[0];
		return {
			version,
			data: release.urls().filter((url) => /\/TTF-source-code-pro-[^/]+\.zip$/.test(url)),
		};
	},
	urls: ({ data }) => data,
});

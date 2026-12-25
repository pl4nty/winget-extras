const directory = 'https://ts.thrustmaster.com/download/accessories/pc/hotas/software/TARGET/';

export default defineShard({
	strategy: async () => {
		// The major-version prefix returns HTTP 300 with links to the available builds.
		const response = await Anthelion.ky(directory + 'TARGET_v3', {
			throwHttpErrors: false,
		});
		if (response.status !== 300) {
			throw new Error(`Expected TARGET download choices, got HTTP ${response.status}`);
		}

		const builds = (await response.text()).matchAll(
			/href="[^"]*\/(TARGET_v(\d+(?:\.\d+)+)(?:_rev(\d+))?\.exe)"/gi,
		);
		const latest = [...builds].sort(
			(a, b) => Anthelion.compareVersions(b[2]!, a[2]!) || Number(b[3] ?? 0) - Number(a[3] ?? 0),
		)[0];
		if (!latest) throw new Error('No TARGET installer found');
		return { version: latest[2]!, data: directory + latest[1] };
	},
	urls: ({ data }) => [data],
});

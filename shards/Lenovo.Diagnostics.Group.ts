function diagnostics(arch: string) {
	return defineShard({
		strategy: async () => {
			// The page often takes longer than the default 10 s timeout.
			const page = await Anthelion.ky('https://pcsupport.lenovo.com/us/en/downloads/ds102688', {
				timeout: 60_000,
				retry: 3,
			}).text();
			const {
				groups: [version],
			} = Anthelion.match(
				page,
				new RegExp(String.raw`ldiag_(\d+\.\d+\.\d+)_windows_${arch}\.exe`, 'i'),
			);
			return { version };
		},
		urls: [
			`https://download.lenovo.com/pccbbs/thinkvantage_en/ldiag_{version}_windows_${arch}.exe`,
		],
	});
}

export default {
	'Lenovo.Diagnostics': diagnostics('x64'),
	'Lenovo.Diagnostics.arm64': diagnostics('arm64'),
};

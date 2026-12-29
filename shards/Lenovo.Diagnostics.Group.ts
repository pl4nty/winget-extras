function diagnostics(arch: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://pcsupport.lenovo.com/us/en/downloads/ds102688',
			regex: new RegExp(String.raw`ldiag_(\d+\.\d+\.\d+)_windows_${arch}\.exe`, 'i'),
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

export default defineShard({
	strategy: 'github-release',
	github: { owner: 'LizardByte', repo: 'libvirtualhid' },
	urls: [
		'https://github.com/LizardByte/libvirtualhid/releases/download/v{version}/libvirtualhid-Windows-AMD64-driver-installer.msi',
	],
});

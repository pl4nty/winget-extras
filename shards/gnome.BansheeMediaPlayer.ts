export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.gnome.org/binaries/win32/banshee/',
		regex: /href="Banshee-(\d+(?:\.\d+)+)\.msi"/i,
	},
	urls: ['https://download.gnome.org/binaries/win32/banshee/Banshee-{version}.msi'],
});

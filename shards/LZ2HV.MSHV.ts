// Keep support for older Windows versions. The Qt 6 build requires Windows 10 1809.
export default defineShard({
	strategy: 'page-match',
	pageMatch: { url: 'http://lz2hv.org/mshv', regex: /MSHV version (\d+(?:\.\d+)+)/i },
	urls: [
		{
			url: 'https://sourceforge.net/projects/mshv/files/MSHV_{version|.|}_Installer_32_and_64bit_QT5.exe/download',
			overrides: { Architecture: 'x86' },
		},
		{
			url: 'https://sourceforge.net/projects/mshv/files/MSHV_{version|.|}_Installer_32_and_64bit_QT5.exe/download',
			overrides: { Architecture: 'x64' },
		},
	],
});

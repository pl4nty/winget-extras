export default defineShard({
	strategy: 'github-release',
	github: { owner: 'Uotan-Dev', repo: 'UotanToolboxNT' },
	urls: [
		'https://github.com/Uotan-Dev/UotanToolboxNT/releases/download/{version}/UotanToolbox_Windows_x64_Installer_{version}.zip',
		'https://github.com/Uotan-Dev/UotanToolboxNT/releases/download/{version}/UotanToolbox_Windows_arm64_Installer_{version}.zip',
	],
});

export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gfwsl.geforce.com/services_toolkit/services/com/nvidia/services/AjaxDriverService.php?func=DriverManualLookup&psid=132&pfid=1071&osID=135&languageCode=1033&dch=1&upCRD=0&qnf=1&sort1=0&numberOfResults=1',
		path: 'IDS.0.downloadInfo.Version',
	},
	urls: [
		'https://uk.download.nvidia.com/Windows/Quadro_Certified/{version}/{version}-quadro-rtx-desktop-notebook-win10-win11-64bit-international-dch-whql.exe',
	],
});

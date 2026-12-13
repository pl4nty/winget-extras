export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gfwsl.geforce.com/services_toolkit/services/com/nvidia/services/AjaxDriverService.php?func=DriverManualLookup&psid=71&pfid=490&osID=57&languageCode=1033&dch=0&upCRD=0&qnf=0&sort1=0&numberOfResults=1',
		path: 'IDS.0.downloadInfo.Version',
	},
	urls: [
		'https://uk.download.nvidia.com/Windows/{version}/{version}-desktop-win10-64bit-international-whql.exe',
		'https://uk.download.nvidia.com/Windows/{version}/{version}-desktop-win10-32bit-international-whql.exe',
	],
});

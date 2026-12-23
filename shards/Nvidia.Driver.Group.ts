function driver(
	{
		psid,
		pfid,
		legacy = false,
		studio = false,
		nfb = false,
	}: { psid: number; pfid: number; legacy?: boolean; studio?: boolean; nfb?: boolean },
	files: string[],
) {
	const query = new URLSearchParams({
		func: 'DriverManualLookup',
		psid: String(psid),
		pfid: String(pfid),
		osID: legacy ? '57' : '135',
		languageCode: '1033',
		dch: legacy ? '0' : '1',
		upCRD: studio ? '1' : '0',
		qnf: nfb ? '1' : '0',
		sort1: '0',
		numberOfResults: '1',
	});
	return defineShard({
		strategy: 'json',
		json: {
			url: `https://gfwsl.geforce.com/services_toolkit/services/com/nvidia/services/AjaxDriverService.php?${query.toString()}`,
			path: 'IDS.0.downloadInfo.Version',
		},
		urls: files.map((file) => `https://uk.download.nvidia.com/Windows/${file}`),
	});
}

export default {
	'Nvidia.Driver.GeForceGameReady': driver({ psid: 131, pfid: 1067 }, [
		'{version}/{version}-desktop-win10-win11-64bit-international-dch-whql.exe',
		'{version}/{version}-rtx-spark-notebook-win11-arm64-international-whql.exe',
	]),
	'Nvidia.Driver.GeForceGameReady.R340': driver({ psid: 1, pfid: 1, legacy: true }, [
		'{version}/{version}-desktop-win10-64bit-international.exe',
		'{version}/{version}-desktop-win10-32bit-international.exe',
	]),
	'Nvidia.Driver.GeForceGameReady.R390': driver({ psid: 71, pfid: 490, legacy: true }, [
		'{version}/{version}-desktop-win10-64bit-international-whql.exe',
		'{version}/{version}-desktop-win10-32bit-international-whql.exe',
	]),
	'Nvidia.Driver.GeForceGameReady.R418': driver({ psid: 99, pfid: 773, legacy: true }, [
		'{version}/{version}-notebook-win10-64bit-international-whql.exe',
	]),
	'Nvidia.Driver.GeForceGameReady.R470': driver({ psid: 95, pfid: 712 }, [
		'{version}/{version}-desktop-win10-win11-64bit-international-dch-whql.exe',
	]),
	'Nvidia.Driver.GeForceGameReady.R580': driver({ psid: 101, pfid: 845 }, [
		'{version}/{version}-desktop-win10-win11-64bit-international-dch-whql.exe',
	]),
	'Nvidia.Driver.Quadro': driver({ psid: 132, pfid: 1071 }, [
		'Quadro_Certified/{version}/{version}-quadro-rtx-desktop-notebook-win10-win11-64bit-international-dch-whql.exe',
	]),
	'Nvidia.Driver.Quadro.NFB': driver({ psid: 132, pfid: 1071, nfb: true }, [
		'Quadro_Certified/{version}/{version}-quadro-rtx-desktop-notebook-win10-win11-64bit-international-dch-whql.exe',
	]),
	'Nvidia.Driver.Quadro.R580': driver({ psid: 73, pfid: 866 }, [
		'Quadro_Certified/{version}/{version}-quadro-rtx-desktop-notebook-win10-win11-64bit-international-dch-whql.exe',
	]),
	'Nvidia.Driver.Studio': driver({ psid: 131, pfid: 1067, studio: true }, [
		'{version}/{version}-desktop-win10-win11-64bit-international-nsd-dch-whql.exe',
		'{version}/{version}-rtx-spark-notebook-win11-arm64-international-nsd-whql.exe',
	]),
	'Nvidia.Driver.Studio.R580': driver({ psid: 101, pfid: 845, studio: true }, [
		'{version}/{version}-desktop-win10-win11-64bit-international-nsd-dch-whql.exe',
	]),
};

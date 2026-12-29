export default {
	'AWeatherGuy.WeatherStationDataLogger': defineShard({
		strategy: async () => {
			const page = await Anthelion.ky('https://wmrx00.sourceforge.net/', {
				timeout: 30_000,
				retry: { limit: 2, retryOnTimeout: true },
			}).text();
			const {
				groups: [version],
			} = Anthelion.match(page, /Version (\d+(?:\.\d+)+) is now the current stable release/i);
			return { version: version! };
		},
		urls: [
			'https://sourceforge.net/projects/wmrx00/files/1.%20Windows%20Install/{version}/WSDL-{version}-Installer.exe/download',
		],
	}),
	'AWeatherGuy.WeatherStationDataLogger.Beta': defineShard({
		strategy: 'sourceforge',
		sourceforge: { project: 'wmrx00', method: 'rss', file: 'WSDL-{version}-Installer.exe' },
		urls: [
			'https://sourceforge.net/projects/wmrx00/files/1.%20Windows%20Install/{version}/WSDL-{version}-Installer.exe/download',
		],
	}),
};

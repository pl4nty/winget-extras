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
	// The installer's version is independent of the release folder it is filed under
	// (5.2.2.0 currently sits in the 5.6.0.0 folder), so read both from the project feed.
	'AWeatherGuy.WeatherStationDataLogger.SteamGauge': defineShard({
		strategy: async () => {
			const feed = await Anthelion.ky(
				'https://sourceforge.net/projects/wmrx00/rss?path=/1.%20Windows%20Install',
				{
					timeout: 60_000,
					retry: 3,
				},
			).text();

			const {
				groups: [folder, version],
			} = Anthelion.match(
				feed,
				/\/1\. Windows Install\/([^/]+)\/WSDL-SteamGauge-(\d+(?:\.\d+)+)-Installer\.exe/,
			);
			return { version: version!, data: { folder } };
		},
		urls: [
			'https://sourceforge.net/projects/wmrx00/files/1.%20Windows%20Install/{data.folder}/WSDL-SteamGauge-{version}-Installer.exe/download',
		],
	}),
};

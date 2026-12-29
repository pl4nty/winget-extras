import { nugetAppxVersion } from '@/scripts/shards-lib/appx';

function xaml(minor: string) {
	return defineShard({
		strategy: async () => {
			const { version, nugetVersion } = await nugetAppxVersion({
				index: 'https://api.nuget.org/v3-flatcontainer/microsoft.ui.xaml/index.json',
				line: new RegExp(String.raw`^2\.${minor}\.\d+$`),
				manifests: `manifests/m/Microsoft/UI/Xaml/2/${minor}`,
				nupkg: (v) => `https://globalcdn.nuget.org/packages/microsoft.ui.xaml.${v}.nupkg`,
				appx: new RegExp(String.raw`Microsoft\.UI\.Xaml\.2\.${minor}\.appx$`, 'i'),
			});
			return { version, data: nugetVersion };
		},
		urls: [
			{
				url: 'https://globalcdn.nuget.org/packages/microsoft.ui.xaml.{data}.nupkg',
				overrides: { Architecture: 'x64' },
			},
			{
				url: 'https://globalcdn.nuget.org/packages/microsoft.ui.xaml.{data}.nupkg',
				overrides: { Architecture: 'x86' },
			},
			{
				url: 'https://globalcdn.nuget.org/packages/microsoft.ui.xaml.{data}.nupkg',
				overrides: { Architecture: 'arm64' },
			},
			{
				url: 'https://globalcdn.nuget.org/packages/microsoft.ui.xaml.{data}.nupkg',
				overrides: { Architecture: 'arm' },
			},
		],
	});
}

export default {
	'Microsoft.UI.Xaml.2.0': xaml('0'),
	'Microsoft.UI.Xaml.2.1': xaml('1'),
	'Microsoft.UI.Xaml.2.2': xaml('2'),
	'Microsoft.UI.Xaml.2.3': xaml('3'),
	'Microsoft.UI.Xaml.2.4': xaml('4'),
};

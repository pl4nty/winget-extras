import { nugetAppxVersion } from '@/scripts/shards-lib/appx';

export default defineShard({
	strategy: async () => {
		const { version, nugetVersion } = await nugetAppxVersion({
			index: 'https://api.nuget.org/v3-flatcontainer/microsoft.ui.xaml/index.json',
			line: /^2\.1\.\d+$/,
			manifests: 'manifests/m/Microsoft/UI/Xaml/2/1',
			nupkg: (v) => `https://globalcdn.nuget.org/packages/microsoft.ui.xaml.${v}.nupkg`,
			appx: /Microsoft\.UI\.Xaml\.2\.1\.appx$/i,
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

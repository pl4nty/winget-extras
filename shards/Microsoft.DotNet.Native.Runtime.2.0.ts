import { nugetAppxVersion } from '@/scripts/shards-lib/appx';

export default defineShard({
	strategy: async () => {
		const { version, nugetVersion } = await nugetAppxVersion({
			index: 'https://api.nuget.org/v3-flatcontainer/microsoft.net.native.compiler/index.json',
			line: /^2\.0\.\d+$/,
			manifests: 'manifests/m/Microsoft/DotNet/Native/Runtime/2/0',
			nupkg: (v) => `https://globalcdn.nuget.org/packages/microsoft.net.native.compiler.${v}.nupkg`,
			appx: /Microsoft\.NET\.Native\.Runtime\.2\.0\.appx$/i,
		});
		return { version, data: nugetVersion };
	},
	urls: [
		{
			url: 'https://globalcdn.nuget.org/packages/microsoft.net.native.compiler.{data}.nupkg',
			overrides: { Architecture: 'x64' },
		},
		{
			url: 'https://globalcdn.nuget.org/packages/microsoft.net.native.compiler.{data}.nupkg',
			overrides: { Architecture: 'x86' },
		},
		{
			url: 'https://globalcdn.nuget.org/packages/microsoft.net.native.compiler.{data}.nupkg',
			overrides: { Architecture: 'arm' },
		},
	],
});

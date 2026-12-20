import { nugetAppxVersion } from '@/scripts/shards-lib/appx';

export default defineShard({
	strategy: async () => {
		const { version, nugetVersion } = await nugetAppxVersion({
			index:
				'https://api.nuget.org/v3-flatcontainer/microsoft.net.native.sharedlibrary-x64/index.json',
			line: /^1\.6\.\d+$/,
			manifests: 'manifests/m/Microsoft/DotNet/Native/Framework/1/6',
			nupkg: (v) =>
				`https://globalcdn.nuget.org/packages/microsoft.net.native.sharedlibrary-x64.${v}.nupkg`,
			appx: /Microsoft\.NET\.Native\.Framework\.1\.6\.appx$/i,
		});
		return { version, data: nugetVersion };
	},
	urls: [
		'https://globalcdn.nuget.org/packages/microsoft.net.native.sharedlibrary-x64.{data}.nupkg',
		'https://globalcdn.nuget.org/packages/microsoft.net.native.sharedlibrary-x86.{data}.nupkg',
		'https://globalcdn.nuget.org/packages/microsoft.net.native.sharedlibrary-arm.{data}.nupkg',
	],
});

import { nugetAppxVersion } from '@/scripts/shards-lib/appx';

function framework(line: RegExp, major: string, minor: string) {
	return defineShard({
		strategy: async () => {
			const { version, nugetVersion } = await nugetAppxVersion({
				index:
					'https://api.nuget.org/v3-flatcontainer/microsoft.net.native.sharedlibrary-x64/index.json',
				line,
				manifests: `manifests/m/Microsoft/DotNet/Native/Framework/${major}/${minor}`,
				nupkg: (v) =>
					`https://globalcdn.nuget.org/packages/microsoft.net.native.sharedlibrary-x64.${v}.nupkg`,
				appx: new RegExp(
					String.raw`Microsoft\.NET\.Native\.Framework\.${major}\.${minor}\.appx$`,
					'i',
				),
			});
			return { version, data: nugetVersion };
		},
		urls: [
			'https://globalcdn.nuget.org/packages/microsoft.net.native.sharedlibrary-x64.{data}.nupkg',
			'https://globalcdn.nuget.org/packages/microsoft.net.native.sharedlibrary-x86.{data}.nupkg',
			'https://globalcdn.nuget.org/packages/microsoft.net.native.sharedlibrary-arm.{data}.nupkg',
		],
	});
}

function runtime(line: RegExp, major: string, minor: string) {
	return defineShard({
		strategy: async () => {
			const { version, nugetVersion } = await nugetAppxVersion({
				index: 'https://api.nuget.org/v3-flatcontainer/microsoft.net.native.compiler/index.json',
				line,
				manifests: `manifests/m/Microsoft/DotNet/Native/Runtime/${major}/${minor}`,
				nupkg: (v) =>
					`https://globalcdn.nuget.org/packages/microsoft.net.native.compiler.${v}.nupkg`,
				appx: new RegExp(
					String.raw`Microsoft\.NET\.Native\.Runtime\.${major}\.${minor}\.appx$`,
					'i',
				),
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
}

export default {
	'Microsoft.DotNet.Native.Framework.1.6': framework(/^1\.6\.\d+$/, '1', '6'),
	'Microsoft.DotNet.Native.Framework.1.7': framework(/^1\.7\.\d+$/, '1', '7'),
	'Microsoft.DotNet.Native.Framework.2.0': framework(/^2\.0\.\d+$/, '2', '0'),
	'Microsoft.DotNet.Native.Framework.2.1': defineShard({
		strategy: async () => {
			const { version, nugetVersion } = await nugetAppxVersion({
				index:
					'https://api.nuget.org/v3-flatcontainer/runtime.win10-x64.microsoft.net.native.sharedlibrary/index.json',
				line: /^2\.1\.\d+$/,
				manifests: 'manifests/m/Microsoft/DotNet/Native/Framework/2/1',
				nupkg: (v) =>
					`https://globalcdn.nuget.org/packages/runtime.win10-x64.microsoft.net.native.sharedlibrary.${v}.nupkg`,
				appx: /Microsoft\.NET\.Native\.Framework\.2\.1\.appx$/i,
			});
			return { version, data: nugetVersion };
		},
		urls: [
			'https://globalcdn.nuget.org/packages/runtime.win10-x64.microsoft.net.native.sharedlibrary.{data}.nupkg',
			'https://globalcdn.nuget.org/packages/runtime.win10-x86.microsoft.net.native.sharedlibrary.{data}.nupkg',
			'https://globalcdn.nuget.org/packages/runtime.win10-arm.microsoft.net.native.sharedlibrary.{data}.nupkg',
		],
	}),
	'Microsoft.DotNet.Native.Runtime.1.6': runtime(/^1\.6\.\d+$/, '1', '6'),
	'Microsoft.DotNet.Native.Runtime.2.0': runtime(/^2\.0\.\d+$/, '2', '0'),
};

function runtime(kind: 'DesktopRuntime' | 'Runtime', major: number, arch: 'x64' | 'x86') {
	const base = 'https://builds.dotnet.microsoft.com/dotnet';
	const desktop = kind === 'DesktopRuntime';
	const directory = desktop ? 'WindowsDesktop' : 'Runtime';
	const product = desktop ? 'windowsdesktop' : 'dotnet';
	return defineShard({
		strategy: 'json',
		json: { url: `${base}/release-metadata/${major}.0/releases.json`, path: 'latest-runtime' },
		urls: [
			{
				url: `${base}/${directory}/{version}/${product}-runtime-{version}-win-${arch}.exe`,
				overrides: { Architecture: arch === 'x64' ? 'arm64' : 'neutral' },
			},
		],
	});
}

export default {
	'Microsoft.DotNet.DesktopRuntime.10.x64': runtime('DesktopRuntime', 10, 'x64'),
	'Microsoft.DotNet.DesktopRuntime.10.x86': runtime('DesktopRuntime', 10, 'x86'),
	'Microsoft.DotNet.DesktopRuntime.5.x86': runtime('DesktopRuntime', 5, 'x86'),
	'Microsoft.DotNet.DesktopRuntime.8.x64': runtime('DesktopRuntime', 8, 'x64'),
	'Microsoft.DotNet.DesktopRuntime.8.x86': runtime('DesktopRuntime', 8, 'x86'),
	'Microsoft.DotNet.DesktopRuntime.9.x64': runtime('DesktopRuntime', 9, 'x64'),
	'Microsoft.DotNet.DesktopRuntime.9.x86': runtime('DesktopRuntime', 9, 'x86'),
	'Microsoft.DotNet.Runtime.10.x64': runtime('Runtime', 10, 'x64'),
	'Microsoft.DotNet.Runtime.10.x86': runtime('Runtime', 10, 'x86'),
	'Microsoft.DotNet.Runtime.8.x64': runtime('Runtime', 8, 'x64'),
	'Microsoft.DotNet.Runtime.8.x86': runtime('Runtime', 8, 'x86'),
	'Microsoft.DotNet.Runtime.9.x64': runtime('Runtime', 9, 'x64'),
	'Microsoft.DotNet.Runtime.9.x86': runtime('Runtime', 9, 'x86'),
};

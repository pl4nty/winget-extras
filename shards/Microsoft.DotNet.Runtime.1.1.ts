export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://builds.dotnet.microsoft.com/dotnet/release-metadata/1.1/releases.json',
		path: 'latest-runtime',
	},
	version: { source: 'display' },
	state: { source: 'value', value: '{version}' },
	urls: [
		'https://builds.dotnet.microsoft.com/dotnet/Runtime/{version}/dotnet-win-x86.{version}.exe',
		'https://builds.dotnet.microsoft.com/dotnet/Runtime/{version}/dotnet-win-x64.{version}.exe',
	],
});

export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://builds.dotnet.microsoft.com/dotnet/release-metadata/10.0/releases.json',
		path: 'latest-runtime',
	},
	urls: [
		{
			url: 'https://builds.dotnet.microsoft.com/dotnet/Runtime/{version}/dotnet-runtime-{version}-win-x86.exe',
			architecture: 'neutral',
		},
	],
});

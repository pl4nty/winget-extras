interface Channel {
	channelItems: { type: string; payloads?: { url: string }[] }[];
}

interface VsManifest {
	packages: { id: string; machineArch?: string; payloads?: { url: string }[] }[];
}

// Download Center lags the build Visual Studio installs, so its MSI fails on any
// machine with Visual Studio ("A newer version of IIS 10.0 Express was found").
export default defineShard({
	strategy: async () => {
		const channel = await Anthelion.ky('https://aka.ms/vs/18/stable/channel').json<Channel>();
		const manifestUrl = channel.channelItems.find((item) => item.type === 'Manifest')!.payloads![0]!
			.url;
		const { packages } = await Anthelion.ky(manifestUrl).json<VsManifest>();
		const urls = packages
			.filter((pkg) => pkg.id === 'Microsoft.VisualStudio.IISExpress.Msi')
			.map((pkg) => pkg.payloads![0]!.url);

		return { version: { source: 'display' }, data: urls.sort() };
	},
	urls: ({ data }) => data,
	state: ({ data }) => data.join(' '),
});

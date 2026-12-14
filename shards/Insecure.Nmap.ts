// Nmap's download page regularly exceeds ky's default ten-second timeout.
export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://nmap.org/download', {
			timeout: 60_000,
			retry: 3,
		}).text();
		return { version: Anthelion.match(page, /dist\/nmap-(\d+(?:\.\d+)+)-setup\.exe/i).groups[0] };
	},
	urls: [
		{ url: 'https://nmap.org/dist/nmap-{version}-setup.exe', overrides: { Architecture: 'x86' } },
	],
});

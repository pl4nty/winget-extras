export default {
	// The version history page 403s for any browser-like User-Agent (Akamai bot
	// protection) but allows non-browser clients through, so spoof a plain one.
	'LDPlayer.LDPlayer.9': defineShard({
		strategy: async () => {
			const html = await Anthelion.ky(
				'https://www.ldplayer.net/other/version-history-and-release-notes.html',
				{
					headers: { 'User-Agent': 'curl/8.0' },
				},
			).text();

			const {
				groups: [version, url],
			} = Anthelion.match(
				html,
				new RegExp(
					String.raw`\\"versionNine\\":\{\\"records\\":\[\{\\"version\\":\\"(?<version>\d+(?:\.\d+)+)\\",\\"releaseDate\\":\\"[\d-]+\\",\\"link\\":\\"(?<url>https://[^"\\]+\.exe)\\"`,
				),
			);
			return { version: version!, data: url! };
		},
		urls: ({ data }) => [data],
	}),
	// The version history page 403s for any browser-like User-Agent (Akamai bot
	// protection) but allows non-browser clients through, so spoof a plain one.
	'LDPlayer.LDPlayer.14': defineShard({
		strategy: async () => {
			const html = await Anthelion.ky(
				'https://www.ldplayer.net/other/version-history-and-release-notes.html',
				{
					headers: { 'User-Agent': 'curl/8.0' },
				},
			).text();

			const {
				groups: [version, url],
			} = Anthelion.match(
				html,
				new RegExp(
					String.raw`\\"versionFourteen\\":\{\\"records\\":\[\{\\"version\\":\\"(?<version>\d+(?:\.\d+)+)v?\\",\\"releaseDate\\":\\"[\d-]+\\",\\"link\\":\\"(?<url>https://[^"\\]+\.exe)\\"`,
				),
			);
			return { version: version!, data: url! };
		},
		urls: ({ data }) => [data],
	}),
};

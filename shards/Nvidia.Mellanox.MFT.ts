export default defineShard({
	strategy: async () => {
		const { latest } = await Anthelion.ky
			.post('https://downloaders.azurewebsites.net/downloaders/mft_downloader/helper.php', {
				body: new URLSearchParams({ action: 'get_versions' }),
			})
			.json<{ latest: string }>();

		// Windows filenames omit the optional LTS label (e.g. -2026 LTS U1).
		const {
			groups: [release, build],
		} = Anthelion.match(latest, /^(\d+\.\d+\.\d+)-(\d+)(?:-\d{4} LTS U\d+)?$/);

		return { version: `${release}.${build}`, data: release! };
	},
	urls: [
		'https://content.mellanox.com/MFT/WinMFT_x64_{version|.|_}.exe',
		'https://content.mellanox.com/MFT/winmft_arm64_{version|.|_}.zip',
	],
	releaseNotes: ({ data }) => ({
		releaseNotesUrl: `https://networking-docs.nvidia.com/mftswum/${data}/release-notes`,
	}),
});

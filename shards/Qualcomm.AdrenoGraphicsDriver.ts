import { getReleases } from '@/scripts/shards-lib/Qualcomm';

const downloadPath = 'software/tools/Windows_Graphics_Driver/Windows/ARM64';

export default defineShard({
	strategy: async () => {
		// The version scheme changed from a build-stamped 260523131.0.152.1 to a dated
		// 2026.08.2, so take the newest release date rather than comparing version
		// strings - getReleases already returns them newest first.
		const releases = await getReleases('Windows_Graphics_Driver');
		const latest = releases.find(
			(release) =>
				release.targetOperatingSystem === 'Windows' &&
				release.targetArchitecture === 'ARM64' &&
				release.file?.downloadLink,
		);
		if (!latest) {
			throw new Error('No Windows ARM64 release found');
		}

		return { version: latest.version, data: latest };
	},
	urls: ({ data }) => [data.file!.downloadLink],
	// The release notes PDF is named after the driver version, which a build-stamped
	// package version does not contain, so use the file name the API reports.
	releaseNotes: ({ data }) => ({
		releaseNotesUrl: data.releaseNote
			? `https://softwarecenter.qualcomm.com/api/download/${downloadPath}/${data.version}/release-notes/${data.releaseNote}`
			: undefined,
	}),
});

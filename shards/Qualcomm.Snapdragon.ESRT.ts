import { getReleases } from '@/scripts/shards-lib/Qualcomm';

export default defineShard({
	strategy: async () => {
		const releases = await getReleases('Snapdragon_ESRT');
		const latest = releases.find(
			(release) =>
				release.releaseBranch === 'Production' &&
				release.targetOperatingSystem === 'Windows' &&
				release.file?.downloadLink,
		)!;

		// The catalog carries a four-part file version (1.0.4.0) while the release is
		// named with three (1.0.4).
		return { version: latest.version.replace(/\.0$/, ''), data: latest.file!.downloadLink };
	},
	urls: ({ data }) => [data],
});

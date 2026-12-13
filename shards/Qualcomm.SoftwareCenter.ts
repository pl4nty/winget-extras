import { getLatestRelease } from '@/scripts/shards-lib/Qualcomm';

export default defineShard({
	strategy: async () => {
		const { version, urls } = await getLatestRelease('Qualcomm_Software_Center', 'Windows');
		return { version, data: urls };
	},
	urls: ({ data }) => data,
});

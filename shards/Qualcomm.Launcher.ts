import { getLatestRelease } from '@/scripts/shards-lib/Qualcomm';

export default defineShard({
	strategy: async () => {
		const { version, urls } = await getLatestRelease('Qualcomm_Launcher', 'Windows');
		return { version, data: urls };
	},
	urls: ({ data }) => data,
});

import { getLatestRelease } from '@/scripts/shards-lib/Qualcomm';

export default defineShard({
	strategy: async () => {
		// Every platform ships inside one archive, so the catalog targets `All` rather
		// than Windows.
		const { version, urls } = await getLatestRelease('Qualcomm_Security_Tools', 'All');
		return { version, data: urls };
	},
	urls: ({ data }) => data,
});

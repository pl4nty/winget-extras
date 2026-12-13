import ky from 'ky';

type Archive = { archive_type: string; archive_id: number; version: string };

export default defineShard({
	strategy: async () => {
		const { results } = await ky('https://onlineservices.epicgames.com/api/cosmos/sdk').json<{
			results: Record<string, Archive>;
		}>();
		const archive = results.sdk!;
		return { version: archive.version.replace(/-CL\d+$/, ''), data: archive };
	},
	urls: ({ data }) => [
		`https://onlineservices.epicgames.com/api/cosmos/sdk/download?archive_id=${data.archive_id}&archive_type=${data.archive_type}`,
	],
});

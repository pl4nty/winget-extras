import { readClickOnce } from '@/scripts/shards-lib/clickonce';
import { mirrorFile } from '@/scripts/shards-lib/mirror';

export default defineShard({
	strategy: async () => {
		const { version, zip } = await readClickOnce(
			'https://explorer.kusto.io/app/Kusto.Explorer.application',
		);
		return { version, data: zip };
	},
	urls: async ({ version, data }) => [
		await mirrorFile('Microsoft.Kusto.Explorer', version, 'Kusto.Explorer.exe.zip', data),
	],
});

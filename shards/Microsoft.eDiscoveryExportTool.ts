import { readClickOnce } from '@/scripts/shards-lib/clickonce';
import { mirrorFile } from '@/scripts/shards-lib/mirror';

export default defineShard({
	strategy: async () => {
		const { version, zip } = await readClickOnce(
			'https://complianceclientsdf.blob.core.windows.net/v16/Microsoft.Office.Client.Discovery.UnifiedExportTool.application',
		);
		return { version, data: zip };
	},
	urls: async ({ version, data }) => [
		await mirrorFile(
			'Microsoft.eDiscoveryExportTool',
			version,
			'Microsoft.Office.Client.Discovery.UnifiedExportTool.zip',
			data,
		),
	],
});

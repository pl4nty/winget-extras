import { match } from 'anthelion/helpers';
import ky from 'ky';

import { headers, mirrorDriver } from '@/scripts/shards-lib/AMD';

export default defineShard({
	strategy: async () => {
		const page = await ky(
			'https://www.amd.com/en/support/downloads/drivers.html/chipsets/am5/x870e.html',
			{ headers },
		).text();
		const {
			groups: [url, version],
		} = match(page, /(https:\/\/drivers\.amd\.com\/drivers\/amd_chipset_software_([\d.]+)\.exe)/i);
		return { version: version!, data: { url: url! } };
	},
	urls: async ({ version, data }) => [
		{ url: await mirrorDriver('AMD.ChipsetSoftware', version, data.url), architecture: 'x64' },
	],
	releaseNotes: ({ version }) => ({
		releaseNotesUrl: `https://www.amd.com/en/resources/support-articles/release-notes/RN-RYZEN-CHIPSET-${version.replaceAll('.', '-')}.html`,
	}),
});

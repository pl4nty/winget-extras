import { match } from 'anthelion/helpers';
import ky from 'ky';

import { mirror } from '@/scripts/shards-lib/mirror';

// radiosky.com answers 403 to the Delivery Optimization agent komac downloads with
export default defineShard({
	strategy: async () => {
		const page = await ky('https://radiosky.com/skypipeishere.html').text();
		const {
			groups: [file, version],
		} = match(page, /(RSPII_Install_(\d+(?:_\d+)+)\.exe)/);

		return { version: version!.replaceAll('_', '.'), data: file! };
	},
	urls: async ({ version, data }) => [
		await mirror('RadioSky.SkyPipe', version, `https://radiosky.com/skypipe/${data}`),
	],
});

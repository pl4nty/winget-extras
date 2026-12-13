import { match } from 'anthelion/helpers';
import ky from 'ky';

// The product page shows "Version 16 Build 6004"; the installer bundles 16.6004.
export default defineShard({
	strategy: async () => {
		const page = await ky('https://www.ireasoning.com/mibbrowser.shtml').text();

		const [major, build] = match(page, /Version\s+(\d+)\s+Build\s+(\d+)/i).groups;
		return { version: `${major}.${build}` };
	},
	urls: ['https://www.ireasoning.com/download/mibfree/setup.exe'],
});

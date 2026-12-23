import { appxVersionAt } from '@/scripts/shards-lib/appx';

// Microsoft only ships this runtime as test assets in microsoft/app-metadata.
export default defineShard({
	strategy: async () => {
		const path = 'test/assets/UwpApp_1/Dependencies';
		const version = await appxVersionAt(
			`https://raw.githubusercontent.com/microsoft/app-metadata/master/${path}/x64/Microsoft.NET.Native.Runtime.1.4.appx`,
		);
		return { version, data: path };
	},
	urls: [
		'https://github.com/microsoft/app-metadata/raw/refs/heads/master/{data}/x64/Microsoft.NET.Native.Runtime.1.4.appx',
		'https://github.com/microsoft/app-metadata/raw/refs/heads/master/{data}/x86/Microsoft.NET.Native.Runtime.1.4.appx',
		'https://github.com/microsoft/app-metadata/raw/refs/heads/master/{data}/ARM/Microsoft.NET.Native.Runtime.1.4.appx',
	],
});

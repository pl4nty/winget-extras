import { extractInstallers, getLatestSdk } from '@/scripts/shards-lib/Microsoft.WindowsSDK';
import { mirrorFile } from '@/scripts/shards-lib/mirror';

// Only ships in the SDK ISO, and no page lists its MSI version (10.1.26100.3624)
const files = ['x86', 'x64', 'arm64'].map(
	(arch) => `Application Verifier ${arch} External Package (DesktopEditions)-${arch}_en-us.msi`,
);
let extracted: ReturnType<typeof extractInstallers> | undefined;

export default defineShard({
	strategy: async () => {
		const sdk = await getLatestSdk();
		return { version: { source: 'display' }, data: sdk };
	},
	urls: ({ data }) =>
		Promise.all(
			files.map((name) =>
				mirrorFile('Microsoft.WindowsSDK.AppVerifier', data.version, name, async () => {
					extracted ??= extractInstallers(data.iso, files);
					return (await extracted).get(name)!;
				}),
			),
		),
	state: ({ data }) => data.version,
});

import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { $ } from 'bun';

import { mirrorFile } from '@/scripts/shards-lib/mirror';

// Some SDK tools only ship in the SDK ISO (~1.2 GB, UDF only), which the SDK archive links per release.

const request = { timeout: 600_000, retry: 3 };

async function getLatestSdk() {
	const page = await Anthelion.ky(
		'https://developer.microsoft.com/en-us/windows/downloads/sdk-archive/',
		request,
	).text();
	const [latest] = Array.from(
		page.matchAll(
			/Windows SDK for Windows 1[01][^(<]*\((10\.0\.\d+\.\d+)\)(?:(?!Windows SDK for Windows)[\s\S])*?<a href="([^"]+)"[^>]*>ISO</g,
		),
		([, version, iso]) => ({ version: version!, iso: iso! }),
	).sort((a, b) => Anthelion.compareVersions(b.version, a.version));
	if (!latest) {
		throw new Error('No Windows SDK releases found');
	}
	return latest;
}

/** Files from the ISO's Installers folder, keyed by name. */
async function extractInstallers(iso: string, names: string[]) {
	const dir = await mkdtemp(join(tmpdir(), 'windows-sdk-'));
	await Bun.write(join(dir, 'sdk.iso'), await Anthelion.ky(iso, request));
	await $`7z e ${join(dir, 'sdk.iso')} -o${dir} ${names.map((name) => `Installers/${name}`)}`.quiet();
	return new Map(names.map((name) => [name, Bun.file(join(dir, name))]));
}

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

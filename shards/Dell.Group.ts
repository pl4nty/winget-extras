import { inflateRawSync } from 'node:zlib';

import { strFromU8 } from 'fflate';

const catalogUrl = 'https://downloads.dell.com/';

interface CatalogComponent {
	path: string;
	releaseId: string;
	version: string;
}

/** Contents of a single-folder MSZIP cabinet, which is what Dell publishes its catalogs as. */
function readCab(cab: Uint8Array): Uint8Array {
	const view = new DataView(cab.buffer, cab.byteOffset, cab.byteLength);
	if (strFromU8(cab.subarray(0, 4)) !== 'MSCF') {
		throw new Error('Not a cabinet file');
	}

	let offset = 36;
	let dataReserve = 0;
	if (view.getUint16(30, true) & 4) {
		dataReserve = view.getUint8(39);
		offset += 4 + view.getUint16(36, true);
	}
	if (view.getUint16(26, true) !== 1 || view.getUint16(offset + 6, true) !== 1) {
		throw new Error('Expected a single MSZIP folder');
	}

	const blockCount = view.getUint16(offset + 4, true);
	const chunks: Uint8Array[] = [];
	let position = view.getUint32(offset, true);
	for (let i = 0; i < blockCount; i++) {
		const size = view.getUint16(position + 4, true);
		const start = position + 8 + dataReserve;
		if (strFromU8(cab.subarray(start, start + 2)) !== 'CK') {
			throw new Error('Bad MSZIP block signature');
		}
		// Each block's deflate stream may reference the previous block's output
		chunks.push(
			inflateRawSync(cab.subarray(start + 2, start + size), { dictionary: chunks.at(-1) }),
		);
		position = start + size;
	}

	const out = new Uint8Array(chunks.reduce((total, chunk) => total + chunk.length, 0));
	let written = 0;
	for (const chunk of chunks) {
		out.set(chunk, written);
		written += chunk.length;
	}
	return out;
}

// Shared by every Dell shard in the run, so each catalog is downloaded once
const catalogs = new Map<string, Promise<string>>();

function fetchCatalog(path: string): Promise<string> {
	let catalog = catalogs.get(path);
	if (!catalog) {
		catalog = (async () => {
			const cab = new Uint8Array(await Anthelion.ky(catalogUrl + path).arrayBuffer());
			return new TextDecoder('utf-16le').decode(readCab(cab));
		})();
		catalogs.set(path, catalog);
	}
	return catalog;
}

function compareVersions(a: string, b: string): number {
	const [left, right] = [a, b].map((version) => version.split('.').map(Number));
	for (let i = 0; i < Math.max(left!.length, right!.length); i++) {
		const difference = (left![i] ?? 0) - (right![i] ?? 0);
		if (difference) return difference;
	}
	return 0;
}

/**
 * The newest x64 package Dell's catalogs list for a Dell Update Package component. The public
 * `CatalogPC.cab` lags releases by months, so read the per-model catalogs from the index instead,
 * most recently regenerated first. Dell publishes several builds of one version, some for a few
 * models only, so ties go to the build the most catalogs list - the one on the download page.
 */
async function getLatestComponent(
	componentId: string,
	nameFilter: RegExp,
	modelCatalogs = 25,
	// Only read model catalogs with this inventoryCollectorType, such as ARM64 for Snapdragon models
	collectorType?: string,
): Promise<CatalogComponent> {
	const index = await fetchCatalog('catalog/CatalogIndexPC.cab');
	const paths = [
		...index.matchAll(
			/<ManifestInformation[^>]*creationDateTime="([^"]+)"[^>]*path="([^"]+)"[^>]*inventoryCollectorType="([^"]+)"/g,
		),
	]
		.filter(([, , , type]) => !collectorType || type === collectorType)
		.map(([, date, path]) => ({ date: date!, path: path! }))
		.sort((a, b) => b.date.localeCompare(a.date))
		.slice(0, modelCatalogs);

	const components = (await Promise.all(paths.map(({ path }) => fetchCatalog(path)))).flatMap(
		(catalog) =>
			catalog
				.split('<SoftwareComponent ')
				.slice(1)
				.filter((component) => component.includes(`componentID="${componentId}"`))
				.map((component): CatalogComponent | undefined => {
					const attribute = (name: string) => component.match(new RegExp(`${name}="([^"]+)"`))?.[1];
					const path = attribute('path');
					const releaseId = attribute('releaseID');
					const version = attribute('vendorVersion');
					return path && releaseId && version && nameFilter.test(path)
						? { path, releaseId, version }
						: undefined;
				})
				.filter((component) => component !== undefined),
	);

	const catalogCounts = Map.groupBy(components, ({ path }) => path);
	const latest = [...catalogCounts.values()].sort(
		(a, b) => compareVersions(b[0]!.version, a[0]!.version) || b.length - a.length,
	)[0]?.[0];
	if (!latest) {
		throw new Error(
			`No package for component ${componentId} in the newest ${modelCatalogs} catalogs`,
		);
	}
	return latest;
}

function component(id: string, name: RegExp) {
	return defineShard({
		strategy: async () => {
			const { path, version } = await getLatestComponent(id, name);
			return { version, data: path };
		},
		urls: ['https://dl.dell.com/{data}'],
	});
}

export default {
	'Dell.CommandMonitor': defineShard({
		strategy: async () => {
			// 1517 is Dell Command | Monitor's x64 component ID and 113782 its ARM64 one; only ARM64 model
			// catalogs list the ARM64 package
			const [x64, arm64] = await Promise.all([
				getLatestComponent('1517', /Dell-Command-Monitor_[^_]+_WIN64_/),
				getLatestComponent('113782', /Dell-Command-Monitor_[^_]+_WINARM64_/, 25, 'ARM64'),
			]);
			if (x64.version !== arm64.version) {
				throw new Error(`x64 ${x64.version} and ARM64 ${arm64.version} versions differ`);
			}
			return { version: x64.version, data: { x64: x64.path, arm64: arm64.path } };
		},
		urls: ['https://dl.dell.com/{data.x64}', 'https://dl.dell.com/{data.arm64}'],
	}),
	// 107174 is Dell Command | Update for Windows Universal's component ID; the name excludes ARM64
	'Dell.CommandUpdate.Universal': component('107174', /Windows-Universal-Application_[^_]+_WIN64_/),
	// 23400 is Dell Command | Update's component ID; the name excludes the ARM64 and pre-3.0 32-bit packages
	'Dell.CommandUpdate': component(
		'23400',
		/Dell-Command-Update-(?:Application|for-Win32)_[^_]+_WIN64_/,
	),
	// 109566 is the Dell Watchdog Timer component the KDC02 package ships under; it also lists older Application packages
	'Dell.WatchdogTimerDriver': component(
		'109566',
		/Dell-Watchdog-Timer-(?:Driver|Application)_[^_]+_WIN64_/,
	),
};

import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';

import { updateVersionState } from 'anthelion/helpers';
import { $, type BunFile } from 'bun';
import { zipSync } from 'fflate';

import { mirrorFile } from '@/scripts/shards-lib/mirror';

// ConfigMgr tools only ship in its install media. The in-console update manifest links each
// release's payload cab, whose SMSSETUP/TOOLS holds every tool.
const manifestLink = 'https://go.microsoft.com/fwlink/?LinkId=2309745';

async function extract(url: string, ...paths: string[]) {
	const dir = await mkdtemp(join(tmpdir(), 'configmgr-'));
	await Bun.write(
		join(dir, 'download.cab'),
		await Anthelion.ky(url, { timeout: 600_000, retry: 3 }),
	);
	await $`7z x ${join(dir, 'download.cab')} -o${dir} ${paths}`.quiet();
	return dir;
}

// Shared by every ConfigMgr shard in the run, so each cab is downloaded once
let release: Promise<{ name: string; payload: string }> | undefined;
let tools: Promise<string> | undefined;

/** Newest build of the latest full release, e.g. 2609. Hotfixes are `Type` 2. */
function latestRelease() {
	return (release ??= (async () => {
		const manifest = await Bun.file(
			join(await extract(manifestLink, 'Manifest.xml'), 'Manifest.xml'),
		).text();
		return manifest
			.split('</ConfigurationManagerUpdate>')
			.filter((update) => update.includes('<Type>0</Type>'))
			.map((update) => ({
				name: Anthelion.match(update, /<Update>(\d+)<\/Update>/).groups[0]!,
				released: Anthelion.match(update, /<ReleasedDate>([^<]+)</).groups[0]!,
				payload: Anthelion.match(update, /ContentUrl="([^"]+)"/).groups[0]!,
			}))
			.sort((a, b) => Number(b.name) - Number(a.name) || b.released.localeCompare(a.released))[0]!;
	})());
}

/** Version of the first exe, e.g. 5.0.9141.1002. 7-Zip writes version.txt as UTF-16LE. */
async function toolVersion(files: BunFile[]) {
	const exe = files
		.map((file) => file.name!)
		.filter((path) => path.endsWith('.exe'))
		.sort()[0]!;
	const info = new TextDecoder('utf-16le').decode(
		await $`7z e -so ${exe} .rsrc/version.txt`.arrayBuffer(),
	);
	return Anthelion.match(info, /FILEVERSION\s+(\d+),(\d+),(\d+),(\d+)/).groups.join('.');
}

/** Version and URL of the installer manifest containing `line`. */
async function findPublished(packageIdentifier: string, line: string) {
	const root = join(
		'manifests',
		packageIdentifier.charAt(0).toLowerCase(),
		...packageIdentifier.split('.'),
	);
	for await (const path of new Bun.Glob('*/*.installer.yaml').scan(root)) {
		const manifest = await Bun.file(join(root, path)).text();
		if (manifest.split('\n').some((text) => text.trim() === line)) {
			return {
				version: Anthelion.match(manifest, /PackageVersion: (\S+)/).groups[0]!,
				url: Anthelion.match(manifest, /InstallerUrl: (\S+)/).groups[0]!,
			};
		}
	}
	return undefined;
}

/** Mirrors the file `globs` match as is, or zips them flat when `fileName` is a zip. */
function configMgrTool(packageIdentifier: string, fileName: string, globs: string[]) {
	return defineShard({
		strategy: async () => {
			const { name, payload } = await latestRelease();
			const display = { source: 'display' } as const;
			// Undefined in dry runs
			const matches = await Anthelion.isStateMatching({ packageIdentifier, state: payload });
			if (matches) {
				return { version: display, data: { payload, version: name, files: [], url: undefined } };
			}

			const dir = join(await (tools ??= extract(payload, 'SMSSETUP/TOOLS')), 'SMSSETUP', 'TOOLS');
			const files = (
				await Promise.all(globs.map((glob) => Array.fromAsync(new Bun.Glob(glob).scan(dir))))
			)
				.flat()
				.map((path) => Bun.file(join(dir, path)));

			// MSIs carry their own version, so they're stored under the release and payload link ID
			const msi = fileName.endsWith('.msi');
			const version = msi ? `${name}-${payload.split('=').at(-1)}` : await toolVersion(files);
			const published = await findPublished(
				packageIdentifier,
				msi
					? `InstallerSha256: ${new Bun.CryptoHasher('sha256')
							.update(await files[0]!.bytes())
							.digest('hex')
							.toUpperCase()}`
					: `PackageVersion: ${version}`,
			);
			// Anthelion only saves state after an update, so a rebuild with the same tools would be
			// downloaded on every run
			if (published && matches === false) {
				await updateVersionState({ packageIdentifier, state: payload });
			}

			return {
				version: published?.version ?? (msi ? display : version),
				data: { payload, version, files, url: published?.url },
			};
		},
		urls: async ({ data }) => [
			data.url ??
				(await mirrorFile(packageIdentifier, data.version, fileName, async () =>
					!fileName.endsWith('.zip')
						? data.files[0]!
						: zipSync(
								Object.fromEntries(
									await Promise.all(
										data.files.map(
											async (file) => [basename(file.name!), await file.bytes()] as const,
										),
									),
								),
							),
				)),
		],
		state: ({ data }) => data.payload,
	});
}

export default {
	'Microsoft.ConfigMgr.CMPivot': configMgrTool('Microsoft.ConfigMgr.CMPivot', 'CMPivot.msi', [
		'CMPivot/CMPivot.msi',
	]),
	'Microsoft.ConfigMgr.CMTrace': configMgrTool('Microsoft.ConfigMgr.CMTrace', 'CMTrace.exe', [
		'CMTrace.exe',
	]),
	'Microsoft.ConfigMgr.ClientSpy': configMgrTool('Microsoft.ConfigMgr.ClientSpy', 'CliSpy.exe', [
		'ClientTools/CliSpy.exe',
	]),
	'Microsoft.ConfigMgr.ClientTools': configMgrTool(
		'Microsoft.ConfigMgr.ClientTools',
		'ClientTools.zip',
		['ClientTools/*'],
	),
	'Microsoft.ConfigMgr.DeploymentMonitoring': configMgrTool(
		'Microsoft.ConfigMgr.DeploymentMonitoring',
		'DeploymentMonitoringTool.exe',
		['ClientTools/DeploymentMonitoringTool.exe'],
	),
	'Microsoft.ConfigMgr.PolicySpy': configMgrTool('Microsoft.ConfigMgr.PolicySpy', 'PolicySpy.exe', [
		'ClientTools/PolicySpy.exe',
	]),
	'Microsoft.ConfigMgr.PowerViewer': configMgrTool(
		'Microsoft.ConfigMgr.PowerViewer',
		'PowerVwr.exe',
		['ClientTools/PowerVwr.exe'],
	),
	'Microsoft.ConfigMgr.SendSchedule': configMgrTool(
		'Microsoft.ConfigMgr.SendSchedule',
		'Microsoft.ConfigMgr.SendSchedule.zip',
		[
			'ClientTools/SendSchedule.exe',
			'ClientTools/SendScheduleMessages.xml',
			'ClientTools/Microsoft.Diagnostics.Tracing.EventSource.dll',
		],
	),
	'Microsoft.ConfigMgr.SupportCenter': configMgrTool(
		'Microsoft.ConfigMgr.SupportCenter',
		'SupportCenterInstaller.msi',
		['SupportCenter/SupportCenterInstaller.msi'],
	),
	'Microsoft.ConfigMgr.UploadOfflineFeedback': configMgrTool(
		'Microsoft.ConfigMgr.UploadOfflineFeedback',
		'UploadOfflineFeedback.zip',
		['UploadOfflineFeedback/*'],
	),
};

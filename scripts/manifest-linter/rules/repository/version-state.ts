import { readFile } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';

import { loadGroup } from 'anthelion/packages';

import { defineRule } from '@/scripts/manifest-linter/rules/helpers';

// A shard sets state as a `state: value` property or `state` shorthand at the end of
// a line or object. Passing a `state` variable as an argument does not.
const SHARD_STATE = /\bstate\s*(?::|,\s*$|})/m;

async function returnsState(shard: string): Promise<boolean> {
	return SHARD_STATE.test(await readFile(shard, 'utf8'));
}

// Anthelion reads version-state/<PackageIdentifier>, without the `.Font` suffix of font
// shard names, and fails the update when the file is missing.
export const versionStateRule = defineRule({
	id: 'repository/version-state',
	async check({ shards, report }) {
		await Promise.all(
			shards
				.filter((shard) => shard.endsWith('.ts'))
				.map(async (shard) => {
					if (!shard.endsWith('.Group.ts') && !(await returnsState(shard))) return;
					const ids = shard.endsWith('.Group.ts')
						? Object.entries(await loadGroup(shard))
								.filter(
									([, member]) =>
										member.state !== undefined || SHARD_STATE.test(String(member.strategy)),
								)
								.map(([id]) => id)
						: [basename(shard, '.ts')];
					for (const id of ids) {
						const identifier = id.replace(/\.Font$/, '');
						const seed = join(dirname(dirname(shard)), 'version-state', identifier);
						if (await Bun.file(seed).exists()) continue;
						report({
							file: shard,
							message: 'shard returns state but has no version-state seed',
							hints: [`add version-state/${identifier} with the state of the merged manifest`],
						});
					}
				}),
		);
	},
});

import { resolve } from 'node:path';

import type { Shard } from 'anthelion';
import { loadGroup } from 'anthelion/packages';

import { defineRule } from '@/scripts/manifest-linter/rules/helpers';

// Strategies that resolve installer URLs for each new version. Shard `urls` replace them.
const URL_STRATEGIES = new Set([
	'appinstaller',
	'electron-builder',
	'ms-download-center',
	'redirect-match',
	'tauri',
	'todesktop',
]);

function resolvesUrls(shard: Shard): boolean {
	if (shard.strategy === 'github-release')
		return (shard.github?.method ?? 'redirect') !== 'redirect';
	return typeof shard.strategy === 'string' && URL_STRATEGIES.has(shard.strategy);
}

// A URL without placeholders is fetched as-is, so new versions keep the old installer.
export const shardUrlsRule = defineRule({
	id: 'repository/shard-urls',
	async check({ shards, report }) {
		await Promise.all(
			shards
				.filter((shard) => shard.endsWith('.ts'))
				.map(async (file) => {
					const members: Record<string, Shard> = file.endsWith('.Group.ts')
						? await loadGroup(file)
						: { '': (await import(resolve(file))).default };
					for (const [id, shard] of Object.entries(members)) {
						const { urls } = shard;
						if (typeof shard.strategy !== 'string' || !Array.isArray(urls)) continue;
						if (!resolvesUrls(shard)) continue;
						const literal = (urls as (string | { url: string })[])
							.map((entry) => (typeof entry === 'string' ? entry : entry.url))
							.filter((url) => /^https?:\/\//.test(url) && !url.includes('{'));
						if (literal.length === 0) continue;
						report({
							file,
							message: `${id ? id + ': ' : ''}shard replaces the ${shard.strategy} strategy URLs with literal URLs`,
							hints: [
								'remove urls and filter files with the strategy options, or template them from strategy data',
							],
						});
					}
				}),
		);
	},
});

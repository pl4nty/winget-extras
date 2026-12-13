import 'anthelion/globals';
import { resolve } from 'node:path';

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

type Shard = {
	strategy?: unknown;
	github?: { method?: string };
	urls?: unknown;
};

function resolvesUrls(strategy: string, shard: Shard): boolean {
	if (strategy === 'github-release') return (shard.github?.method ?? 'redirect') !== 'redirect';
	return URL_STRATEGIES.has(strategy);
}

// A URL without placeholders is fetched as-is, so new versions keep the old installer.
export const shardUrlsRule = defineRule({
	id: 'repository/shard-urls',
	async check({ shards, report }) {
		await Promise.all(
			shards
				.filter((shard) => shard.endsWith('.ts'))
				.map(async (file) => {
					const { default: shard }: { default: Shard } = await import(resolve(file));
					const { strategy, urls } = shard;
					if (typeof strategy !== 'string' || !Array.isArray(urls)) return;
					if (!resolvesUrls(strategy, shard)) return;
					const literal = (urls as (string | { url: string })[])
						.map((entry) => (typeof entry === 'string' ? entry : entry.url))
						.filter((url) => /^https?:\/\//.test(url) && !url.includes('{'));
					if (literal.length === 0) return;
					report({
						file,
						message: `shard replaces the ${strategy} strategy URLs with literal URLs`,
						hints: [
							'remove urls and filter files with the strategy options, or template them from strategy data',
						],
					});
				}),
		);
	},
});

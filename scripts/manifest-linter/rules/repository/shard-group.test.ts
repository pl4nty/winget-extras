import { expect, test } from 'bun:test';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { checkRule, record } from '@/scripts/manifest-linter/rules/test-utils';

import { shardCoverageRule } from './shard-coverage';
import { shardUrlsRule } from './shard-urls';
import { versionStateRule } from './version-state';

test('repository rules check each group member under its own package ID', async () => {
	const root = await mkdtemp(join(tmpdir(), 'shard-group-'));
	const file = join(root, 'Acme.Group.ts');
	await writeFile(
		file,
		`export default {
 'Acme.App.Font': defineShard({strategy:'static',state:{source:'value',value:'a'}}),
 'Acme.App': defineShard({strategy:'redirect-match',urls:['https://example.com/app.exe']}),
 };`,
	);
	const input = {
		shards: [file],
		records: [record('version'), record('version', { root: 'fonts' })],
	};
	expect(await checkRule(shardCoverageRule, input)).toHaveLength(0);
	const urls = await checkRule(shardUrlsRule, input);
	expect(urls).toHaveLength(1);
	expect(urls[0]?.message).toContain('Acme.App:');
	const states = await checkRule(versionStateRule, input);
	expect(states).toHaveLength(1);
	expect(states[0]?.hints?.[0]).toContain('version-state/Acme.App ');
});

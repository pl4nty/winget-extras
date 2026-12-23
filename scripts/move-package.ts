import { glob, mkdir, readFile, rename, rmdir, stat, writeFile } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';

const [from, to] = process.argv.slice(2);

if (!from || !to) {
	throw new Error('usage: bun manifests:move <old identifier> <new identifier>');
}

const packagePath = (root: string, identifier: string) => {
	return join(root, identifier[0]!.toLowerCase(), ...identifier.split('.'));
};

const manifestPath = packagePath('manifests', from);
const root = await stat(manifestPath).then(
	() => 'manifests',
	() => 'fonts',
);
const oldPath = root === 'manifests' ? manifestPath : packagePath(root, from);
const newPath = packagePath(root, to);

const shardIdentifier = root === 'fonts' ? `${from}.Font` : from;
const newShardIdentifier = root === 'fonts' ? `${to}.Font` : to;
const shard = (await Array.fromAsync(glob(`shards/${shardIdentifier}.{ts,ts.disabled}`)))[0];

async function groupEdit(fromId: string, toId: string) {
	for await (const file of glob('shards/*.Group.ts')) {
		const prefix = basename(file, '.Group.ts');
		if (fromId !== prefix && !fromId.startsWith(prefix + '.')) continue;
		const { loadGroup } = await import('anthelion/packages');
		const members = await loadGroup(file);
		if (!Object.hasOwn(members, fromId)) continue;
		if (toId !== prefix && !toId.startsWith(prefix + '.')) {
			throw new Error(`Move ${fromId} out of ${file} before changing its prefix`);
		}
		if (Object.hasOwn(members, toId)) throw new Error(`${toId} already exists in ${file}`);
		const source = await readFile(file, 'utf8');
		const key = new RegExp(`^([ \\t]*)(['"])${RegExp.escape(fromId)}\\2(?=\\s*:)`, 'm');
		if (!key.test(source)) throw new Error(`Cannot locate the key for ${fromId} in ${file}`);
		return {
			file,
			contents: source.replace(key, (_, indent, quote) => indent + quote + toId + quote),
		};
	}
}

const edit = shard ? undefined : await groupEdit(shardIdentifier, newShardIdentifier);

for (const relativeFile of await Array.fromAsync(
	glob('**/*.yaml', { cwd: oldPath, withFileTypes: false }),
)) {
	const oldFile = join(oldPath, relativeFile);
	const newFile = join(dirname(oldFile), basename(oldFile).replace(from, to));

	await writeFile(
		oldFile,
		(await readFile(oldFile, 'utf8')).replaceAll(
			`PackageIdentifier: ${from}`,
			`PackageIdentifier: ${to}`,
		),
	);
	if (newFile !== oldFile) await rename(oldFile, newFile);
}

await mkdir(dirname(newPath), { recursive: true });
await rename(oldPath, newPath);

if (edit) await writeFile(edit.file, edit.contents);
if (shard) {
	await rename(shard, shard.replace(shardIdentifier, newShardIdentifier));
}

for (let path = dirname(oldPath); path !== root; path = dirname(path)) {
	try {
		await rmdir(path);
	} catch {
		break;
	}
}

console.log(`Moved ${from} to ${to}`);

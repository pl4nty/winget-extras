import { getLatestComponent } from '@/scripts/shards-lib/Dell';

export default defineShard({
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
});

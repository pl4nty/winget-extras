import { getLatestComponent } from '@/scripts/shards-lib/Dell';

export default defineShard({
	strategy: async () => {
		// 23400 is Dell Command | Update's component ID; the name excludes the ARM64 and pre-3.0 32-bit packages
		const { path, version } = await getLatestComponent(
			'23400',
			/Dell-Command-Update-(?:Application|for-Win32)_[^_]+_WIN64_/,
		);
		return { version, data: path };
	},
	urls: ['https://dl.dell.com/{data}'],
});

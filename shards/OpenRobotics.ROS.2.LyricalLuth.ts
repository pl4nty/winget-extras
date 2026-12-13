import { match } from 'anthelion/helpers';

// Upstream tags use dates, while package versions use the patch-release number.
export default defineShard({
	strategy: 'github-release',
	github: { owner: 'ros2', repo: 'ros2', method: 'api-list', tagRegex: /release-lyrical-/ },
	version: ({ github }) => {
		const {
			groups: [patch],
		} = match(github.title ?? '', /Lyrical Luth - Patch Release (\d+)/i);
		return `1.${patch}`;
	},
	urls: ({ github }) => github.urls().filter((url) => /-windows-AMD64\.zip(?:\.zip)?$/.test(url)),
});

import { match } from 'anthelion/helpers';

// Releases are tagged with the product version (v1.0.0) while the package is
// versioned by the bundle it ships (Windows.DevHome_0.2101.858.0.msixbundle),
// so read the version from the asset name and drop its trailing revision.
export default defineShard({
	strategy: 'github-release',
	github: { owner: 'microsoft', repo: 'WindowsAdvancedSettings', method: 'api-list' },
	version: ({ github }) =>
		match(
			github.urls().find((url) => url.endsWith('.msixbundle')),
			/_(\d+(?:\.\d+){2})\.\d+\.msixbundle$/,
		).groups[0],
	urls: ({ github }) => github.urls().filter((url) => url.endsWith('.msixbundle')),
});

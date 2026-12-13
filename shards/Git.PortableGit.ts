import { match } from 'anthelion/helpers';

// Git for Windows tags releases as 2.55.0.windows.5, but the package version
// is 2.55.0.5. Later rebuilds, such as .windows.2, become 2.55.0.2.
export default defineShard({
	strategy: 'github-release',
	github: { owner: 'git-for-windows', repo: 'git', method: 'api-list' },
	version: ({ github }) => {
		const {
			groups: [baseVersion, buildNumber],
		} = match(github.tag, /^(\d+(?:\.\d+)+)\.windows\.(\d+)$/);
		return buildNumber === '1' ? baseVersion! : `${baseVersion}.${buildNumber}`;
	},
	urls: ({ github }) => github.urls().filter((url) => /\/PortableGit-[^/]+\.7z\.exe$/.test(url)),
});

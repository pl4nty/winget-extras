function ubuntuFont(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://design.ubuntu.com/font',
			regex:
				/href="(?<url>https:\/\/assets\.ubuntu\.com\/v1\/[0-9a-f]+-ubuntu-font-family-(?<version>\d+(?:\.\d+)+)\.zip)"/i,
		},
		urls: [{ url: '{captures.url}', nestedInstallerMatches: [`${name}-`] }],
	});
}

export default {
	'Canonical.UbuntuFont.Font': ubuntuFont('Ubuntu'),
	'Canonical.UbuntuFont.Mono.Font': ubuntuFont('UbuntuMono'),
	'Canonical.UbuntuFont.SansMono.Font': defineShard({
		strategy: 'github-release',
		github: { owner: 'canonical', repo: 'Ubuntu-Sans-Mono-fonts' },
		urls: [
			'https://github.com/canonical/Ubuntu-Sans-Mono-fonts/releases/download/v{version}/Ubuntu-Sans-Mono-fonts-v{version}.zip',
		],
	}),
};

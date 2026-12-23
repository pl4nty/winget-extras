export default defineShard({
	strategy: 'github-release',
	github: { owner: 'IdreesInc', repo: 'Monocraft' },
	urls: [
		'https://github.com/IdreesInc/Monocraft/releases/download/v{version}/Monocraft-nerd-fonts-patched.ttc',
	],
});

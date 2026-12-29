function monocraft(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: { owner: 'IdreesInc', repo: 'Monocraft' },
		urls: [`https://github.com/IdreesInc/Monocraft/releases/download/v{version}/Monocraft-${file}`],
	});
}

export default {
	'IdreesInc.Monocraft.Font': monocraft('ttf.zip'),
	'IdreesInc.Monocraft.NerdFont.Font': monocraft('nerd-fonts-patched.ttc'),
};

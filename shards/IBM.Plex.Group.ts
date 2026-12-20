function plex(family: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'IBM',
			repo: 'plex',
			method: 'api-list',
			perPage: 100,
			tagRegex: new RegExp(`@ibm/plex-${family}@`),
		},
		urls: [
			`https://github.com/IBM/plex/releases/download/{github.rawTag}/${family.endsWith('-variable') ? '' : 'ibm-'}plex-${family}.zip`,
		],
	});
}

export default {
	'IBM.Plex.Math.Font': plex('math'),
	'IBM.Plex.Mono.Font': plex('mono'),
	'IBM.Plex.Sans.Arabic.Font': plex('sans-arabic'),
	'IBM.Plex.Sans.Condensed.Font': plex('sans-condensed'),
	'IBM.Plex.Sans.Devanagari.Font': plex('sans-devanagari'),
	'IBM.Plex.Sans.Font': plex('sans'),
	'IBM.Plex.Sans.Hebrew.Font': plex('sans-hebrew'),
	'IBM.Plex.Sans.JP.Font': plex('sans-jp'),
	'IBM.Plex.Sans.KR.Font': plex('sans-kr'),
	'IBM.Plex.Sans.SC.Font': plex('sans-sc'),
	'IBM.Plex.Sans.TC.Font': plex('sans-tc'),
	'IBM.Plex.Sans.Thai.Font': plex('sans-thai'),
	'IBM.Plex.Sans.Thai.Looped.Font': plex('sans-thai-looped'),
	'IBM.Plex.Sans.Variable.Font': plex('sans-variable'),
	'IBM.Plex.Serif.Font': plex('serif'),
	'IBM.Plex.Serif.Variable.Font': plex('serif-variable'),
};

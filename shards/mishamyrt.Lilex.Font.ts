export default defineShard({
	strategy: 'github-release',
	github: { owner: 'mishamyrt', repo: 'Lilex' },
	urls: ['https://github.com/mishamyrt/Lilex/releases/download/{version}/Lilex.zip'],
});

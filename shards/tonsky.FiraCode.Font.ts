export default defineShard({
	strategy: 'github-release',
	github: { owner: 'tonsky', repo: 'FiraCode' },
	urls: ['https://github.com/tonsky/FiraCode/releases/download/{version}/Fira_Code_v{version}.zip'],
});

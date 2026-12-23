export default defineShard({
	strategy: 'github-release',
	github: { owner: 'bol-van', repo: 'zapret2' },
	urls: ['https://github.com/bol-van/zapret2/releases/download/v{version}/zapret2-v{version}.zip'],
});

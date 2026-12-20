export default defineShard({
	strategy: 'github-release',
	github: { owner: 'nmap', repo: 'npcap' },
	urls: ['https://npcap.com/dist/npcap-{version}.exe'],
	releaseNotes: { source: 'github' },
});

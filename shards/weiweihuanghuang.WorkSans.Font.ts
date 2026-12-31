export default defineShard({
	strategy: 'github-release',
	github: { owner: 'weiweihuanghuang', repo: 'Work-Sans' },
	urls: ['https://github.com/weiweihuanghuang/Work-Sans/archive/refs/tags/{github.rawTag}.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/weiweihuanghuang/Work-Sans/releases/tag/{github.rawTag}',
	},
});

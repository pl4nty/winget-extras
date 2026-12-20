export default defineShard({
	strategy: 'github-release',
	github: { owner: '0xType', repo: '0xProto' },
	urls: ['https://github.com/0xType/0xProto/releases/download/{version}/0xProto_{version|.|_}.zip'],
});

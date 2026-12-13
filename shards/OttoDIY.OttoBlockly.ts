export default defineShard({
	strategy: 'github-release',
	github: { owner: 'OttoDIY', repo: 'blockly' },
	urls: [
		'https://github.com/OttoDIY/blockly/releases/download/v{version}/ottoblockly.Setup.{version}.exe',
	],
});

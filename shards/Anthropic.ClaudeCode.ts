export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.claude.ai/claude-code-releases/latest',
		regex: /(\d+\.\d+\.\d+)/i,
	},
	urls: [
		'https://downloads.claude.ai/claude-code-releases/{version}/win32-x64/claude.exe',
		'https://downloads.claude.ai/claude-code-releases/{version}/win32-arm64/claude.exe',
	],
});

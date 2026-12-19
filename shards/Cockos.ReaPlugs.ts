export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.reaper.fm/reaplugs/',
		regex: /reaplugs\d+_x64-install\.exe">ReaPlugs VST v(\d+\.\d+)/i,
	},
	urls: [
		'https://www.reaper.fm/reaplugs/reaplugs{version|.|}_x64-install.exe',
		'https://www.reaper.fm/reaplugs/reaplugs{version|.|}-install.exe',
	],
});

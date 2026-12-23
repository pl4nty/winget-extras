export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://moji.or.jp/ipafont/ipafontdownload/',
		regex: /IPAexフォント Ver\.(\d+\.\d+)/i,
	},
	version: '{version|00|}',
	urls: ['https://moji.or.jp/wp-content/ipafont/IPAexfont/IPAexfont{version|.|}.zip'],
});

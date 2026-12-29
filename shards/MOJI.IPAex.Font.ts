export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://moji.or.jp/ipafont/ipafontdownload/',
		regex: /IPAexフォント Ver\.(\d+\.\d+)/i,
	},
	urls: ['https://moji.or.jp/wp-content/ipafont/IPAexfont/IPAexfont{version|.|}.zip'],
});

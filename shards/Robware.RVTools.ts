export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dell.com/en-us/shop/vmware/sl/rvtools',
		regex: /https:\/\/downloads\.dell\.com\/rvtools\/RVTools(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://downloads.dell.com/rvtools/RVTools{version}.msi'],
});

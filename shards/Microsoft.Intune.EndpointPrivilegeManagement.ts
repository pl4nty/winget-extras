export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://epmagent.manage.microsoft.com/epmagentpeeus?restype=container&comp=list',
		regex: /<Name>epmagentmsi\/(\d+(?:\.\d+)+)\/EPMAgent\.msi<\/Name>/i,
	},
	urls: ['https://epmagent.manage.microsoft.com/epmagentpeeus/epmagentmsi/{version}/EPMAgent.msi'],
});

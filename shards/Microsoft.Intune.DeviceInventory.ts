export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://extensibilityagent.manage.microsoft.com/extensibilityagent?restype=container&comp=list',
		regex: /<Name>oemagentmsi\/(\d+(?:\.\d+)+)\/InventoryAdaptorPackaging\.msi<\/Name>/i,
	},
	urls: [
		'https://extensibilityagent.manage.microsoft.com/extensibilityagent/oemagentmsi/{version}/InventoryAdaptorPackaging.msi',
	],
});

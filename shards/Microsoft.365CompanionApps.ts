export default defineShard({
	strategy: 'appinstaller',
	appinstaller: {
		url: [
			'https://res.public.onecdn.static.microsoft/m365companion/5mttl/prod/Microsoft.M365Companions_x64.appinstaller',
			'https://res.public.onecdn.static.microsoft/m365companion/5mttl/prod/Microsoft.M365Companions_arm64.appinstaller',
		],
	},
});

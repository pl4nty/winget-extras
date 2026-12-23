export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: ['https://www.serialporttool.com/download/TimeTravel/TimeTravel.zip'],
	state: {
		source: 'response-header',
		url: 'https://www.serialporttool.com/download/TimeTravel/TimeTravel.zip',
		header: 'last-modified',
	},
	replace: true,
});

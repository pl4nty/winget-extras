export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: { id: 50721, regex: /^Microsoft Fluent Fonts for non-Windows OS\.zip$/i },
	replace: true,
});

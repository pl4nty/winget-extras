export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/pim/merkuro/master/windows/',
		regex: /(?<file>merkuro-master-(?<version>\d+)-windows-cl-msvc\d{4}-x86_64\.exe)"/i,
	},
	urls: ['https://cdn.kde.org/ci-builds/pim/merkuro/master/windows/{captures.file}'],
	replace: true,
});

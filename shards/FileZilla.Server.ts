import { fileZilla } from '@/scripts/shards-lib/FileZilla';

export default defineShard({
	...fileZilla('FileZilla.Server', 'server', ['win64']),
	releaseNotes: {
		releaseNotesUrl: 'https://filezilla-project.org/versions.php?type=server',
	},
});

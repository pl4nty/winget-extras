export default defineShard({
	strategy: 'github-release',
	github: { owner: 'osmanonurkoc', repo: 'Windhawk-Backup-Manager' },
	urls: [
		'https://github.com/osmanonurkoc/Windhawk-Backup-Manager/releases/download/{version}/Windhawk_Backup_Manager_x64.exe',
		'https://github.com/osmanonurkoc/Windhawk-Backup-Manager/releases/download/{version}/Windhawk_Backup_Manager_ARM64.exe',
	],
});

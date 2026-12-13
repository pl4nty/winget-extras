import { configMgrTool } from '@/scripts/shards-lib/Microsoft.ConfigMgr';

export default configMgrTool('Microsoft.ConfigMgr.SupportCenter', 'SupportCenterInstaller.msi', [
	'SupportCenter/SupportCenterInstaller.msi',
]);

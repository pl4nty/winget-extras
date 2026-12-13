import { configMgrTool } from '@/scripts/shards-lib/Microsoft.ConfigMgr';

export default configMgrTool(
	'Microsoft.ConfigMgr.DeploymentMonitoring',
	'DeploymentMonitoringTool.exe',
	['ClientTools/DeploymentMonitoringTool.exe'],
);

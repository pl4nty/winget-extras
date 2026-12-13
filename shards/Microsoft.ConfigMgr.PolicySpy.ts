import { configMgrTool } from '@/scripts/shards-lib/Microsoft.ConfigMgr';

export default configMgrTool('Microsoft.ConfigMgr.PolicySpy', 'PolicySpy.exe', [
	'ClientTools/PolicySpy.exe',
]);

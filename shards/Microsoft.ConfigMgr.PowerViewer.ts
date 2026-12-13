import { configMgrTool } from '@/scripts/shards-lib/Microsoft.ConfigMgr';

export default configMgrTool('Microsoft.ConfigMgr.PowerViewer', 'PowerVwr.exe', [
	'ClientTools/PowerVwr.exe',
]);

import { configMgrTool } from '@/scripts/shards-lib/Microsoft.ConfigMgr';

export default configMgrTool('Microsoft.ConfigMgr.ClientSpy', 'CliSpy.exe', [
	'ClientTools/CliSpy.exe',
]);

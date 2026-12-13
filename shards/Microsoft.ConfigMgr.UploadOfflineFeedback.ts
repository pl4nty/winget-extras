import { configMgrTool } from '@/scripts/shards-lib/Microsoft.ConfigMgr';

export default configMgrTool(
	'Microsoft.ConfigMgr.UploadOfflineFeedback',
	'UploadOfflineFeedback.zip',
	['UploadOfflineFeedback/*'],
);

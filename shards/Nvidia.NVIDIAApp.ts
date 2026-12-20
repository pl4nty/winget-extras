export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nvidia.com/en-us/software/nvidia-app/',
		regex: /NVIDIA_app_v(?<version>\d+(?:\.\d+)+)_x64\.exe/i,
	},
	urls: [
		'https://us.download.nvidia.com/nvapp/client/{version}/x64/NVIDIA_app_v{version}_x64.exe',
		'https://us.download.nvidia.com/nvapp/client/{version}/arm64/NVIDIA_app_v{version}_arm64.exe',
	],
});

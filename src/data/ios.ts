// 安禾播放器 iOS 端 (AnhePlayer-iOS) 常量与元数据配置

export const IOS_OWNER = "raclen";
export const IOS_REPO = "AnhePlayer-iOS";
export const IOS_REPO_URL = `https://github.com/${IOS_OWNER}/${IOS_REPO}`;
export const IOS_RELEASES_URL = `${IOS_REPO_URL}/releases`;
export const IOS_RELEASES_LATEST_URL = `${IOS_RELEASES_URL}/latest`;
export const IOS_LATEST_API = `https://api.github.com/repos/${IOS_OWNER}/${IOS_REPO}/releases/latest`;

/** API 不可用时的兜底版本与下载直链 */
export const IOS_FALLBACK_VERSION = "0.1.20";
export const IOS_FALLBACK_FILE = `AnhePlayer-iOS-v${IOS_FALLBACK_VERSION}-unsigned.ipa`;
export const IOS_FALLBACK_URL = `${IOS_REPO_URL}/releases/download/v${IOS_FALLBACK_VERSION}/${IOS_FALLBACK_FILE}`;

export interface IosFeature {
  icon: string;
  title: string;
  desc: string;
}

export const IOS_FEATURES: IosFeature[] = [

];

export const IOS_GUIDE_STEPS = [
 
];

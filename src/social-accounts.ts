export type SocialPlatform =
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'tiktok'
  | 'x'
  | 'youtube';

export interface SocialAccount {
  platform: SocialPlatform;
  href: string;
  active: boolean;
}

export const SOCIAL_ACCOUNTS: readonly SocialAccount[] = [];

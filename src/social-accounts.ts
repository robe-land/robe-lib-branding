export type SocialPlatform =
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'tiktok'
  | 'x'
  | 'youtube';

export interface SocialAccount {
  readonly platform: SocialPlatform;
  readonly href: string;
  readonly active: boolean;
}

const configuredSocialAccounts: readonly SocialAccount[] = [];

export const SOCIAL_ACCOUNTS: readonly Readonly<SocialAccount>[] = Object.freeze(
  configuredSocialAccounts.map((account) => Object.freeze({ ...account })),
);

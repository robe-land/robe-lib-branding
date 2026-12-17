import ferrisWheelMark from './assets/ferris-wheel.svg';
import { SOCIAL_ACCOUNTS, type SocialPlatform } from './social-accounts';

export interface FooterDestinations {
  about: string;
  contact: string;
  privacy: string;
  terms: string;
}

export interface RobeLandFooterProps {
  destinations: FooterDestinations;
}

type FooterLinkLabel = 'About' | 'Contact' | 'Privacy' | 'Terms';

const socialPlatformNames: Record<SocialPlatform, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  tiktok: 'TikTok',
  x: 'X',
  youtube: 'YouTube',
};

const socialPlatformHosts: Record<SocialPlatform, readonly string[]> = {
  facebook: ['facebook.com', 'm.facebook.com', 'www.facebook.com'],
  instagram: ['instagram.com', 'www.instagram.com'],
  linkedin: ['linkedin.com', 'www.linkedin.com'],
  tiktok: ['tiktok.com', 'www.tiktok.com'],
  x: ['twitter.com', 'www.twitter.com', 'x.com', 'www.x.com'],
  youtube: ['m.youtube.com', 'youtu.be', 'youtube.com', 'www.youtube.com'],
};

function validateDestination(label: FooterLinkLabel, value: unknown): string {
  if (typeof value !== 'string' || value.trim() === '' || value.trim() === '#') {
    throw new TypeError(`${label} must have a functional destination.`);
  }

  const href = value.trim();
  let destination: URL;
  try {
    destination = new URL(href, 'https://robe.land');
  } catch {
    throw new TypeError(`${label} must have a valid URL or local route.`);
  }

  const isContactMethod = label === 'Contact'
    && (destination.protocol === 'mailto:' || destination.protocol === 'tel:');
  if (destination.protocol !== 'https:' && !isContactMethod) {
    throw new TypeError(`${label} must use HTTPS or a local route.`);
  }
  if (isContactMethod && destination.pathname.trim() === '') {
    throw new TypeError(`${label} must have a functional destination.`);
  }

  return href;
}

function validateSocialDestination(platform: SocialPlatform, href: string): string {
  let destination: URL;
  try {
    destination = new URL(href);
  } catch {
    throw new TypeError(`${socialPlatformNames[platform]} must have a valid HTTPS URL.`);
  }
  if (
    destination.protocol !== 'https:'
    || !socialPlatformHosts[platform].includes(destination.hostname)
    || destination.port !== ''
    || destination.username !== ''
    || destination.password !== ''
  ) {
    throw new TypeError(
      `${socialPlatformNames[platform]} must use HTTPS on its platform domain.`,
    );
  }
  return destination.href;
}

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const svgProps = {
    'aria-hidden': true,
    focusable: false,
    viewBox: '0 0 24 24',
  } as const;

  switch (platform) {
    case 'facebook':
      return (
        <svg {...svgProps}>
          <path
            d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.9v8h3.4Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...svgProps}>
          <rect
            fill="none"
            height="18"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.8"
            width="18"
            x="3"
            y="3"
          />
          <circle
            cx="12"
            cy="12"
            fill="none"
            r="4"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="17.5" cy="6.5" fill="currentColor" r="1" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...svgProps}>
          <path
            d="M5.2 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 10h3v10h-3V10Zm5 0h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.6V20h-3v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20h-3V10Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'tiktok':
      return (
        <svg {...svgProps}>
          <path
            d="M16.5 3c.4 2.4 1.8 3.8 4 4v3.4a9.3 9.3 0 0 1-4-1.2v6.2a5.8 5.8 0 1 1-5.8-5.8 6.4 6.4 0 0 1 1.3.1v3.6a2.8 2.8 0 1 0 1.2 2.3V3h3.3Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'x':
      return (
        <svg {...svgProps}>
          <path
            d="M18.9 2h3.3l-7.2 8.2L23.5 22h-6.7l-5.2-7.2L5.3 22H2l7.7-8.8L1.5 2h6.9l4.7 6.7L18.9 2Zm-1.2 18h1.8L7.4 3.9H5.5L17.7 20Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...svgProps}>
          <path
            d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.9V8.1l6.5 3.9-6.5 3.9Z"
            fill="currentColor"
          />
        </svg>
      );
  }
}

export function RobeLandFooter({ destinations }: RobeLandFooterProps) {
  if (!destinations || typeof destinations !== 'object') {
    throw new TypeError('All four footer destinations are required.');
  }

  const links = [
    { label: 'About', href: validateDestination('About', destinations.about) },
    { label: 'Contact', href: validateDestination('Contact', destinations.contact) },
    { label: 'Privacy', href: validateDestination('Privacy', destinations.privacy) },
    { label: 'Terms', href: validateDestination('Terms', destinations.terms) },
  ] as const;
  const activeSocialAccounts = SOCIAL_ACCOUNTS
    .filter((account) => account.active)
    .map((account) => ({
      ...account,
      href: validateSocialDestination(account.platform, account.href),
    }));

  return (
    <footer aria-label="Robe Land site footer" className="robe-land-footer">
      <div className="robe-land-footer__brand">
        <img alt="" src={ferrisWheelMark} />
        <span>Robe Land</span>
      </div>
      <nav aria-label="Footer navigation" className="robe-land-footer__navigation">
        {links.map(({ label, href }) => (
          <a href={href} key={label}>{label}</a>
        ))}
      </nav>
      {activeSocialAccounts.length > 0 && (
        <nav aria-label="Social media" className="robe-land-footer__social">
          {activeSocialAccounts.map(({ platform, href }, index) => (
            <a
              aria-label={`Robe Land on ${socialPlatformNames[platform]}`}
              className="robe-land-footer__social-link"
              href={href}
              key={`${platform}-${index}`}
            >
              <SocialIcon platform={platform} />
            </a>
          ))}
        </nav>
      )}
      <p className="robe-land-footer__copyright">
        © {new Date().getFullYear()} Robe Land
      </p>
    </footer>
  );
}

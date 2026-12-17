import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

const socialConfiguration = vi.hoisted(() => ({
  accounts: [
    {
      platform: 'instagram',
      href: 'https://www.instagram.com/robe-land',
      active: true,
    },
    {
      platform: 'facebook',
      href: 'https://www.facebook.com/robe-land',
      active: false,
    },
  ],
}));

vi.mock('../src/social-accounts', () => ({
  SOCIAL_ACCOUNTS: socialConfiguration.accounts,
}));

import { RobeLandFooter, type FooterDestinations } from '../src/footer';

const storyDestinations: FooterDestinations = {
  about: '#storybook-about',
  contact: '#storybook-contact',
  privacy: '#storybook-privacy',
  terms: '#storybook-terms',
};

function renderFooter() {
  return renderToStaticMarkup(
    createElement(RobeLandFooter, { destinations: storyDestinations }),
  );
}

afterEach(() => {
  socialConfiguration.accounts[0].href = 'https://www.instagram.com/robe-land';
  socialConfiguration.accounts[1].href = 'https://www.facebook.com/robe-land';
});

describe('RobeLandFooter social accounts', () => {
  it('renders configured active accounts and omits inactive accounts', () => {
    const markup = renderFooter();

    expect(markup).toContain('aria-label="Robe Land on Instagram"');
    expect(markup).toContain('href="https://www.instagram.com/robe-land"');
    expect(markup).not.toContain('aria-label="Robe Land on Facebook"');
  });

  it.each([
    'https://www.facebook.com/robe-land',
    'http://www.instagram.com/robe-land',
  ])('rejects an active Instagram link outside its approved HTTPS domain: %s', (href) => {
    socialConfiguration.accounts[0].href = href;

    expect(() => renderFooter()).toThrow(
      'Instagram must use HTTPS on its platform domain.',
    );
  });
});

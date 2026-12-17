import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RobeLandFooter, type FooterDestinations } from '../src/footer';

const storyDestinations: FooterDestinations = {
  about: '#storybook-about',
  contact: '#storybook-contact',
  privacy: '#storybook-privacy',
  terms: '#storybook-terms',
};

function renderFooter(destinations: FooterDestinations) {
  return renderToStaticMarkup(
    createElement(RobeLandFooter, { destinations }),
  );
}

afterEach(() => {
  vi.useRealTimers();
});

describe('RobeLandFooter', () => {
  it('renders functional required navigation and omits unconfigured social accounts', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2031-02-01T00:00:00Z'));

    const markup = renderFooter(storyDestinations);

    expect(markup).toContain('aria-label="Footer navigation"');
    expect(markup).toContain('© 2031 Robe Land');
    expect(markup).not.toContain('aria-label="Social media"');
    for (const href of Object.values(storyDestinations)) {
      expect(markup).toContain(`href="${href}"`);
    }
  });

  it('rejects blank and placeholder destinations', () => {
    expect(() => renderFooter({ ...storyDestinations, about: ' ' }))
      .toThrow('About must have a functional destination.');
    expect(() => renderFooter({ ...storyDestinations, terms: '#' }))
      .toThrow('Terms must have a functional destination.');
  });

  it('rejects unsafe navigation schemes', () => {
    expect(() => renderFooter({
      ...storyDestinations,
      privacy: 'javascript:void(0)',
    })).toThrow('Privacy must use HTTPS or a local route.');
  });
});

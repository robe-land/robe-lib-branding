import type { Meta, StoryObj } from '@storybook/react-vite';
import { RobeLandFooter, type FooterDestinations } from './footer';

const storyDestinations: FooterDestinations = {
  about: '#storybook-about',
  contact: '#storybook-contact',
  privacy: '#storybook-privacy',
  terms: '#storybook-terms',
};

function FooterPresentation({ destinations }: { destinations: FooterDestinations }) {
  return (
    <>
      <RobeLandFooter destinations={destinations} />
      <section className="storybook-destination" id="storybook-about">
        <h2>About</h2>
        <p>Storybook-only anchor destination for checking footer navigation.</p>
      </section>
      <section className="storybook-destination" id="storybook-contact">
        <h2>Contact</h2>
        <p>Storybook-only anchor destination for checking footer navigation.</p>
      </section>
      <section className="storybook-destination" id="storybook-privacy">
        <h2>Privacy</h2>
        <p>Storybook-only anchor destination for checking footer navigation.</p>
      </section>
      <section className="storybook-destination" id="storybook-terms">
        <h2>Terms</h2>
        <p>Storybook-only anchor destination for checking footer navigation.</p>
      </section>
    </>
  );
}

const meta = {
  title: 'Shared/RobeLandFooter',
  component: FooterPresentation,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof FooterPresentation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { destinations: storyDestinations },
};
export const Desktop: Story = {
  args: { destinations: storyDestinations },
  parameters: { viewport: { defaultViewport: 'footerDesktop' } },
};
export const Mobile: Story = {
  args: { destinations: storyDestinations },
  parameters: { viewport: { defaultViewport: 'footerMobile' } },
};


import type { Meta, StoryObj } from '@storybook/react-vite';

function FooterReference() {
  return (
    <>
      <footer aria-label="Robe Land site footer" className="robe-land-footer">
        <div className="robe-land-footer__brand">
          <img alt="" src="/ferris-wheel.svg" />
          <span>Robe Land</span>
        </div>
        <nav aria-label="Footer navigation" className="robe-land-footer__navigation">
          <a href="#storybook-about">About</a>
          <a href="#storybook-contact">Contact</a>
          <a href="#storybook-privacy">Privacy</a>
          <a href="#storybook-terms">Terms</a>
        </nav>
        <p className="robe-land-footer__copyright">
          © {new Date().getFullYear()} Robe Land
        </p>
      </footer>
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
  component: FooterReference,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof FooterReference>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};


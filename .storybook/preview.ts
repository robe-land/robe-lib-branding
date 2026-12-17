import type { Preview } from '@storybook/react-vite';
import '../tests/visual/fonts/fonts.css';
import './footer-reference.css';
import '../src/footer.css';

const preview: Preview = {
  parameters: {
    viewport: {
      viewports: {
        footerMobile: {
          name: 'Footer · 390 × 844',
          styles: { width: '390px', height: '844px' },
        },
        footerDesktop: {
          name: 'Footer · 1440 × 900',
          styles: { width: '1440px', height: '900px' },
        },
      },
    },
    backgrounds: {
      disable: true,
    },
  },
};

export default preview;


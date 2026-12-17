# Robe Land Branding Library

Shared runtime components and configuration for consistent Robe Land product
branding.

## Shared footer

The Robe Land footer is designed as a reusable React component. Its consumer
must provide real destinations for **About**, **Contact**, **Privacy**, and
**Terms**. The component does not invent routes or render placeholder links.
Robe Games is the planned first consumer, but integration is deferred until
the product routes and approved legal destinations are available.

Social account configuration is owned centrally by this repository. Only
verified, active accounts belong in that configuration; an empty configuration
renders no social icons. Configure accounts in `src/social-accounts.ts`; the
initial account list is intentionally empty. Active links must use verified
HTTPS destinations.

The component's Storybook presentation provides an isolated demonstration of
the approved compact, dark footer treatment. Its navigation targets are local
to the Storybook story, not production destinations. Consumers must provide
their actual About, Contact, Privacy, and Terms destinations; blank links,
placeholder `#` links, and unsafe URL schemes are rejected.

The React component and its stylesheet are separate package exports. Consumers
must load `@robe-land/branding/style.css` alongside the component. The library
is not published; consumer wiring and publication remain separate lifecycle
decisions.

The Ferris-wheel asset is sourced from
[`robe-land/.github` branding](https://github.com/robe-land/.github/blob/main/branding/ferris-wheel.svg).
The existing `public/ferris-wheel.svg` URL is retained for static-asset
consumers. Keep the packaged copy at `src/assets/ferris-wheel.svg` aligned
with the canonical asset. The visual-test Inter font and its separate
OFL-1.1 license are under `tests/visual/fonts/`.

## Development

Requirements: Node.js 22+, npm 10+, Python 3.11+, and the pinned
`eng-lifecycle` command.

```sh
python3 -m pip install -r .github/requirements-metadata.txt
npm ci
npx playwright install chromium
./scripts/verify
npm run storybook
```

Storybook includes `1440 × 900` desktop and `390 × 844` mobile viewports. The
lifecycle visual gate checks both against the versioned baselines in
`tests/visual/baselines/`.



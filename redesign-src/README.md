# Afra website redesign

The interface and RFQ workflow come from the Afra Website Upgrade project in Lovable, revision `7931f32173662d6308c81ca09414bdf030956f54`. This static adapter reuses the original site's published photography, font files, brand assets and license records. It uses no Lovable runtime or backend. The existing site and its routes remain at their original paths.

Run `npm ci`, `npm test` and `npm run build` from this directory. The build writes to the repository's `redesign/` folder. Serve the repository root and visit `/redesign/` in order to load the shared public assets.

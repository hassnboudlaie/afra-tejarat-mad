# Afra homepage 3D design and release checks

The model helps a buyer recognize a family of equipment. It illustrates the product type. The linked product page and part number determine fit. Keep commercial claims, product names, references and inquiry links in HTML.

## Presentation

- Keep the industrial palette, readable labels and quiet backgrounds. Show a three-quarter view on first paint. Frame the full silhouette and its contact shadow throughout a turn.
- Give the subject real depth. The reverse side must have its own geometry. Model moving parts at their pivots and check the connections at both ends of a stroke.
- Let a single visible equipment model move at a time. Make the expanded view take priority. Honor reduced motion, keep vertical scrolling usable and stop rendering when the tab is hidden.
- Keep text and navigation steady. Make a tap open the large view, a drag rotate it, and a pinch zoom in the large view. Keep the product link distinct. Avoid instructions over the image and persistent playback buttons.
- Preserve the dedicated MAHLE detail viewer and the seasonal window independently. The animated map illustrates markets. Its arcs do not describe individual shipments.

## Implementation

- `scripts/home-depth.mjs` adds the entry module and stylesheet to the five homepages. Update their resource versions when publishing changes. Keep nested module versions in sync.
- `assets/depth/home.mjs` mounts the enhancements. Preserve the underlying images and links when adding a model. Match the local catalog by product identity, independent of order.
- `hauler.mjs` and `equipment.mjs` build the meshes. For articulated groups, register child transforms before their parents. Recompute each pose from rest. Keep the reduced mesh recognizable.
- `truck.mjs` controls visibility, gestures, the shared renderer and the product dialog. `turntable.mjs` handles projection, lighting, shadows and the software fallback. `globe.mjs` controls market selection and routes.

## Checks before release

1. Run `node scripts/check-home-models.mjs` for geometry, framing, motion and software rendering. In a full checkout, run the usual site build and static checks. Review the generated page diff.
2. Check 320, 390, 768 and 1366 px layouts, both writing directions and each of FA, EN, AR, TR and ZH. Check card contrast, category destinations, market links, the mobile menu and access to the RFQ form.
3. Switch machines and compare successive frames. Check tap, drag, scroll, zoom, focus return and Escape. Check reduced motion and a browser without WebGL. Confirm static product links still work with scripts disabled.
4. Verify the production release and open each live homepage. Check that the stylesheet, entry module and nested modules load together. Repeat a model change, a product dialog and a market selection on the live site.

## Surface and photo reference

The catalog shows the site's original images on inactive cards. The card nearest the middle of the screen, the focused card or the open dialog takes priority. A separate static product link remains under each image. Retain the supplied media when editing a card.

The same mesh and UV layout are used by both renderers in the interactive view. The optional greyscale WebP maps store surface variation and diffuse visibility sampled from 52 directions. Direct shadows, highlights and glass reflections respond at runtime. The maps load locally when the model becomes active. In their absence the direct lighting still works.

Run `node scripts/bake-home-light.mjs truck` to rebuild one map after changing geometry or UVs. Run it without arguments for the complete set. The offline tool needs FFmpeg with libwebp. Update the version for each changed resource and run the model checks before publishing. The additional simplified geometry is covered by the tests for compatibility.

# CompatLine interface system

## Product surface

CompatLine uses an independent API compatibility IDE with activity bar, file tree, semantic diff, consumer impact rail, and release terminal. Its primary interaction is to walk a change set through compatibility rules and migration impact.

## Design DNA

- Product: API change compatibility and migration decision
- Navigation: apis, baseline, changes, consumers, release
- Visual engine: CSS version conveyor and diff
- Asset system: prepared API, version and migration icons, using prepared Font Awesome assets
- Typography: developer grotesk plus code monospace
- Palette: #fff9e8, #191919, #f0b400, #006d77

## Differentiation rule

This interface does not reuse the shared headline, side visual, three metrics, record cards, and four-detail-panel skeleton from the first pass. Layout, navigation placement, information density, responsive behavior, and interaction hierarchy are specific to this product.

The client reads real deployed state from GenLayer Studionet. Loading and error states do not replace unavailable contract data with sample records.

# Asset inventory and rights

**Use:** Inventory and rights summary for `assets/` and `processed-assets/`. The earlier pixel/file scan is historical; it was not rerun on 25 December 2026. Catalog JSON is useful for technical metadata, not proof of licensing.

## Rights summary

| Asset group | Current boundary |
|---|---|
| `assets/Characters_free/`, `assets/Interiors_free/` | `assets/LICENSE.txt` permits use and editing in non-commercial projects. Commercial use and resale are prohibited. Keep separate from the Apache-2.0 source license. |
| `assets/Old/` | Provenance and separate license are unclear. Do not publish or reuse these assets until verified. |
| `assets/1.png`–`7.png`, `assets/2.jpg` | Gather Town product screenshots used as design references. Permission to redistribute or bundle is not established; they are excluded from runtime asset processing. |
| `assets/free_overview.png` | Reference preview only; do not extract production sprites from it. |

The current asset license is [`assets/LICENSE.txt`](assets/LICENSE.txt). The original free-pack page is [LimeZu Modern Interiors](https://limezu.itch.io/moderninteriors); verify current terms before public or commercial use. Team/media permissions are a separate gate.

## Technical inventory

The original scan recorded 72 files: 63 pixel-art production/legacy files, 8 reference-only images, and 1 license file. It reported no exact byte duplicates, 10 pixel-exact scale-variant groups, and matching composite/strip animation sheets for four characters. Those counts have not been refreshed.

Detailed machine-readable metadata and review queues are in:

- [`asset-catalog.json`](processed-assets/catalog/asset-catalog.json)
- [`animations-metadata.json`](processed-assets/catalog/animations-metadata.json)
- [`tilesets-metadata.json`](processed-assets/catalog/tilesets-metadata.json)
- [`ambiguous-review-queue.json`](processed-assets/catalog/ambiguous-review-queue.json)
- [`Asset pipeline guide`](tools/asset-pipeline/README.md)
- [`Historical validation report`](processed-assets/reports/validation-report.md)

Ambiguous furniture clusters and legacy assets still need human classification before reuse. Do not infer rights from a generated catalog entry.

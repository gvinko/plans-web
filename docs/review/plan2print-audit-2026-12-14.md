# Plan2Print engineering review — 14 December 2026

## Toy laptop build

The CAD source and three plate scripts are in `designs/toy-laptop/`. The P1S-sized concept has a 150 × 100 mm base, replaceable 138 × 78 mm screen drawing, blue keycaps, and a pin hinge. GitHub Actions produces separate STL and colour-aware 3MF files for base, screen, and hinge plates.

Generated geometry passed Sculta's strict export. Bambu Studio inspection and a physical P1S print are still required to confirm orientation, supports, hinge fit, card retention, and assembly.

## Recommended product changes

1. Make printer checks explicit: compare each part with the P1S build volume and show orientation, AMS colour, material, and plate assignment before export.
2. Make multi-plate splitting visible: record plate membership and assembly order, and do not claim arbitrary imported STL meshes can be safely split unless validated.
3. Preserve source-to-export traceability: store CAD source revision, generated files, and slicer notes together.
4. Protect user data: keep IndexedDB stores and backup format stable; verify migrations before schema changes.
5. Record evidence separately: CAD validity, slicer review, and physical fit should be separate build-history states.

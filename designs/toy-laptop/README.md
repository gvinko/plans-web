# Toy laptop — P1S + AMS

- Nominal body footprint: 150 × 100 mm.
- Keep each generated scene on the P1S 256 mm build area.
- Source: `toy-laptop.sculta` (millimetres).
- Blue key group: assign a blue AMS slot; graphite and screen parts are separate named objects/material groups.
- Screen: slide a drawing card (up to 138 × 78 mm, trim to fit) into the side guides; remove the top clip to replace it.
- Lid: use the separate interleaved hinge barrels and 2.6 mm pin. The geometry models an open assembly pose; the pin permits closing after assembly.
- CI artifact: GitHub Actions → **Build toy laptop CAD exports** → `toy-laptop-p1s-ams`.

First pass only. Confirm dimensions and the strict export in Bambu Studio, then test the pin fit, lid swing, card retention, and button clearances. Sculta models the keycaps as colored raised keys; these are tactile toy keys and are not a switch or spring mechanism.

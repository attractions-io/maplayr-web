# Changelog

## [0.5.0] - 2026-12-28

- Maps show the 3D models included in them. `MapView.playAnimation(name)` plays a model's animation.
- Tilt the map up to 45°, with the new `tilt` option of `MapView.moveCamera`, by dragging two fingers up or down, or by dragging with the shift or alt key held. Set `MapView.tiltGesturesEnabled` to `false` to turn the gestures off.
- Show a building's levels with `MapView.showLevel`. `Map.buildings` lists a map's buildings, and `MapView.focusedBuildings` those in view, with `buildingfocus` and `buildingunfocus` events when they change. Levels change without animating for anyone who has asked for reduced motion.
- Place annotations on a building level, and route between levels, with `MultilevelCoordinates` and `MultilevelMapPoint`.
- Each release includes TypeScript types, `maplayr.d.ts` for the script and `maplayr.d.mts` for the ES module, with the type of each event a `MapView` or an `Annotation` fires.
- Detaching a map view releases its WebGL context, so opening many maps on a page no longer blanks one still showing.
- Zooming quickly loads the tiles in view before those passed on the way.

## [0.4.7] - 2026-12-22

- No changes to the SDK.

## [0.4.6] - 2026-12-21

- No changes to the SDK.

## [0.4.5] - 2026-12-10

- No changes to the SDK.

## [0.4.4] - 2026-12-09

- No changes to the SDK.

## [0.4.3] - 2026-12-08

- No changes to the SDK. The public repo gains a README and a sample page.

## [0.4.1] - 2026-11-24

- The last release before this changelog; earlier releases are listed on the public repo's commits.

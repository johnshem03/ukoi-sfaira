## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2024-06-17 - Added interactive cursor states and screen reader support to Three.js canvas
**Learning:** Three.js dynamically generates a `<canvas>` element that lacks semantic meaning (ignoring screen readers) and does not visually indicate that it can be dragged/rotated by default. This makes 3D elements feel inaccessible and visually static until interacted with.
**Action:** Always assign `role="img"` and an `aria-label` to dynamically generated WebGL canvases, and utilize controls' event listeners (like `OrbitControls` `start`/`end`) to toggle `cursor: grab`/`cursor: grabbing` styles to provide tactile visual feedback.

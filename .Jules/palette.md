## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2024-06-14 - Making Three.js Canvases Accessible
**Learning:** Three.js and WebGL `<canvas>` elements are completely opaque to screen readers by default and are not focusable, making 3D interactions inaccessible to keyboard-only and visually impaired users.
**Action:** When initializing a WebGL renderer, always add `role="img"`, a descriptive `aria-label`, and `tabIndex = 0` to the `renderer.domElement`. Additionally, for `OrbitControls`, explicitly call `controls.listenToKeyEvents(renderer.domElement)` so keyboard arrow keys can pan/rotate the view when the canvas is focused, and ensure a `:focus-visible` outline is provided in CSS.

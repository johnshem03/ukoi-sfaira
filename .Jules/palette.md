## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2024-06-08 - 3D Canvas Accessibility and Keyboard Navigation
**Learning:** Three.js `<canvas>` elements are completely inaccessible to screen readers and keyboard users by default. Without ARIA roles, the entire visualization is invisible. Furthermore, `OrbitControls` require explicit binding to keyboard events to allow keyboard navigation (pan/zoom/rotate).
**Action:** Always assign `role="img"` and an `aria-label` to dynamically generated `<canvas>` elements for screen readers. Explicitly call `listenToKeyEvents(window)` or bind to the specific DOM element when using `OrbitControls` so keyboard users can interact with the 3D scene.

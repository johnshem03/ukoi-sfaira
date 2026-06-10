## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2024-06-10 - Add Keyboard Accessibility for Three.js OrbitControls
**Learning:** Three.js `OrbitControls` by default does not listen to keyboard events like arrow keys for panning or rotating. This creates an accessibility barrier for keyboard users navigating 3D scenes.
**Action:** Always call `this.controls.listenToKeyEvents(window)` or pass a specific focusable DOM element to enable keyboard navigation when implementing `OrbitControls`.

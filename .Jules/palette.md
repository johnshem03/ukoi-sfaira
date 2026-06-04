## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.

## 2024-06-04 - Accessible 3D Canvas Key-Bindings
**Learning:** Three.js elements are opaque to screen readers and difficult for keyboard-only users to navigate by default. Intercepting global key events can disrupt normal page flow.
**Action:** When using Three.js `OrbitControls` (or similar), set the canvas `role="application"`, assign a `tabIndex`, give it an `aria-label`, and use `controls.listenToKeyEvents(window)` or bind explicitly to the canvas to enable robust, native-feeling keyboard accessibility for 3D interactions.

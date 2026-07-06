## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2026-07-06 - WebGL Canvas Accessibility
**Learning:** Three.js and other WebGL canvases are by default inaccessible to screen readers and keyboard navigation, effectively hiding critical visual information from users with disabilities.
**Action:** Always add `role="img"`, a descriptive `aria-label`, and `tabindex="0"` to the `renderer.domElement` to ensure the visualization is perceivable and focusable.

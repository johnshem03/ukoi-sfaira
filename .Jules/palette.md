## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.

## 2026-06-29 - Improve WebGL canvas accessibility
**Learning:** WebGL/Three.js `<canvas>` elements are inherently invisible to screen readers and inaccessible via keyboard navigation by default, which creates a black hole for accessibility in 3D visualizations.
**Action:** Always add `role="img"`, a descriptive `aria-label`, and `tabindex="0"` to any WebGL/Three.js canvas to ensure it is perceivable to screen readers and focusable via keyboard.
## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2026-06-25 - Made Three.js Canvas Accessible
**Learning:** WebGL/Three.js canvases lack inherent semantics and are invisible to screen readers and inaccessible via keyboard by default.
**Action:** Always add `role="img"`, a descriptive `aria-label`, and `tabindex="0"` to the canvas element when creating a WebGL/Three.js visualization.

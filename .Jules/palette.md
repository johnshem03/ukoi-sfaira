## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2026-07-07 - Added accessibility to WebGL Canvas
**Learning:** WebGL canvases (like Three.js scenes) are natively opaque to screen readers and keyboard navigation, causing critical accessibility failures for assistive technology users.
**Action:** Always include `role="img"`, a descriptive `aria-label`, and `tabindex="0"` on WebGL/Three.js canvases to ensure the visualization is perceivable and keyboard-focusable.

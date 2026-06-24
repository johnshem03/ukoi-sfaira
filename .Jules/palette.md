## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2026-06-24 - Canvas Accessibility for 3D visualizations
**Learning:** WebGL and Three.js canvas elements are completely opaque to screen readers by default, and aren't focusable by keyboards, making entire 3D interactive visualizations invisible to assistive technologies.
**Action:** Always add `role="img"` with a descriptive `aria-label` and `tabindex="0"` to the root canvas element of any 3D/WebGL visualization to ensure it is perceivable and keyboard-accessible.

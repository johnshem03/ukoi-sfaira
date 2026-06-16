## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2025-01-28 - Canvas Accessibility for 3D Visualizations
**Learning:** WebGL canvas elements (like those created by Three.js) are opaque to assistive technologies by default. Screen readers will ignore them completely unless explicit semantic information is provided.
**Action:** Always add `role="img"` and an appropriate descriptive `aria-label` to dynamically generated `<canvas>` elements to ensure screen reader users are aware of the visual content being rendered.

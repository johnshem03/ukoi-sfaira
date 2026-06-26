## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2024-06-26 - Added accessibility roles and focus states to Three.js Canvas
**Learning:** WebGL/Three.js `<canvas>` elements are completely opaque to screen readers and keyboard navigation by default, meaning visually impaired users may miss crucial visual content and keyboard users cannot easily interact.
**Action:** Always add `role="img"`, a descriptive `aria-label`, and `tabindex="0"` to WebGL canvases so they are announced appropriately by screen readers and are reachable via keyboard tabbing.

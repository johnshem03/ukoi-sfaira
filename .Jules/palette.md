## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.

## 2024-06-04 - WebGL Canvas Accessibility
**Learning:** WebGL canvas elements are by default completely opaque to screen readers and keyboard users, making the entire interactive visualization inaccessible.
**Action:** Always add `role="img"`, a descriptive `aria-label`, and `tabindex="0"` to WebGL canvas elements to ensure they are perceivable and keyboard-focusable.
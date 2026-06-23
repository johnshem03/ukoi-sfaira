## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2025-01-20 - Ensure WebGL canvas is perceivable to screen readers
**Learning:** WebGL canvas elements are completely opaque to screen readers by default. When rendering interactive 3D content, such as a globe visualization with orbit controls, it is critical to explicitly provide `role="img"`, a descriptive `aria-label`, and `tabindex="0"`.
**Action:** Always add `role="img"`, an `aria-label`, and `tabindex="0"` to WebGL canvas DOM elements to make them accessible and keyboard-focusable.

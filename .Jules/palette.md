## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2024-06-28 - Adding Accessibility to WebGL/Canvas Elements
**Learning:** WebGL `<canvas>` elements are inherently invisible to screen readers and cannot receive keyboard focus by default, which creates a massive accessibility void for users relying on assistive technologies to understand 3D visualizations.
**Action:** Always add `role="img"`, a descriptive `aria-label`, and `tabindex="0"` to the `renderer.domElement` before appending it to the DOM to ensure 3D canvas content is perceivable and focusable.

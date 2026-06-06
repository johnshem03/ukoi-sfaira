## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2024-05-24 - Interactive Canvas Accessibility
**Learning:** Three.js canvas elements are inherently inaccessible to keyboard users and screen readers unless explicitly configured. Using OrbitControls requires mapping the `listenToKeyEvents` to the canvas itself.
**Action:** Always assign `role="img"`, `aria-label`, and `tabindex="0"` to the webgl canvas DOM element when adding 3D scenes. Ensure OrbitControls listens to key events on the canvas, and add `focus-visible` styles to the canvas for keyboard users.

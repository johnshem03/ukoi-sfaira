## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2025-01-08 - WebGL Canvas Accessibility & Shortcut Hints
**Learning:** WebGL canvases (like Three.js) are completely opaque to screen readers by default. Keyboard accessibility for visual controls also improves the experience for power users.
**Action:** When adding WebGL components, always apply `role="img"` and an `aria-label` to the generated canvas element. Add keyboard shortcuts for key actions and surface them using `aria-keyshortcuts` and `title` attributes on buttons to improve both accessibility and power-user UX.

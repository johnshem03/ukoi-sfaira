## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.
## 2026-06-05 - Added cursor states and accessibility labels to interactive 3D canvas
**Learning:** Interactive canvases (like Three.js scenes with OrbitControls) are completely opaque to screen readers by default and lack basic interaction cues like `cursor: grab`. Users are easily confused about whether the element is interactable.
**Action:** Always assign `role="img"` and a descriptive `aria-label` to Three.js/WebGL canvases, and use CSS `cursor: grab/grabbing` when canvas controls (e.g. OrbitControls) are enabled.

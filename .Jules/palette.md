## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.

## 2025-02-21 - Adding Grab Affordance to 3D Canvases
**Learning:** Interactive 3D canvases (like Three.js scenes with OrbitControls) lack default cursor affordances indicating they can be grabbed, rotated, or panned. This can leave users guessing if the element is interactive.
**Action:** Always add `cursor: grab;` and `cursor: grabbing;` (on `:active`) to draggable 3D canvas containers to provide immediate visual feedback that the object is manipulable.
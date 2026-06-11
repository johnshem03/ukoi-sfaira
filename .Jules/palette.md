## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.## 2024-06-11 - Add Keyboard Shortcuts
**Learning:** Adding keyboard shortcuts (T for Theme, R for Rotation) along with inline tooltips improves accessibility and navigation efficiency without cluttering the UI. Checking for INPUT or TEXTAREA elements is critical to prevent accidental triggers when typing.
**Action:** Use document-level event listeners for shortcuts, ensure inputs are ignored, and update UI labels explicitly to show the shortcut keys.

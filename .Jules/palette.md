## 2024-06-03 - Added ARIA pressed states and focus visibility to toggle buttons
**Learning:** Toggle buttons without `aria-pressed` or explicit `focus-visible` states cause significant accessibility issues for keyboard and screen-reader users, as they cannot easily perceive the current active state or current focus element.
**Action:** Always include `aria-pressed` attributes that update dynamically for buttons functioning as toggles, and ensure interactive elements have a clear `focus-visible` outline for keyboard navigation.

## 2025-01-24 - Keyboard shortcut hints in tooltips
**Learning:** Users often miss keyboard shortcuts. Adding hints like '(T)' to tooltips (`title` attribute) makes power user features discoverable without cluttering the UI.
**Action:** Add shortcut keys in parentheses to button `title` attributes when implementing keyboard listeners.
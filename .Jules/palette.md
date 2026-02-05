## 2025-01-24 - Accessibility Skip Link Implementation
**Learning:** For a 'skip to main content' link to function correctly in certain browsers like Chrome and Safari, the target container must be made programmatically focusable by adding the `tabindex="-1"` attribute. In static templates without a pre-configured build system, avoid using global formatters as they generate large, unreviewable diffs that obscure micro-UX improvements.
**Action:** Always add `tabindex="-1"` to skip-link targets and perform targeted manual edits or use selective search-and-replace instead of global formatting.

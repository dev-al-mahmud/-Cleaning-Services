# Bolt's Performance Journal

## 2024-05-16 - Initial Bottleneck Discovery
**Learning:** Found render-blocking `@import` for Google Fonts in `style.css` and multiple below-the-fold images without `loading="lazy"`.
**Action:** Move font imports to HTML with resource hints and apply lazy loading to eligible images.

## 2024-05-16 - Font Loading Regression Risk
**Learning:** Removing a global `@import` from a shared CSS file can break font rendering on other HTML pages if they aren't also updated with `<link>` tags.
**Action:** Always check for all HTML consumers of a stylesheet before removing global resources. If other pages exist but cannot be updated, consider keeping the import but optimizing it (e.g., `font-display: swap`) or providing a maintainability warning in the CSS.

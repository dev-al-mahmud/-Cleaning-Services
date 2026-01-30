## 2025-05-15 - [Font Loading & Asset Prioritization]
**Learning:** In static templates, render-blocking `@import` in CSS for Google Fonts is a common but avoidable bottleneck. Moving these to `<link>` tags with `preconnect` in the HTML head significantly speeds up font discovery.
**Action:** Always audit CSS files for `@import` and migrate to HTML `<link>` with resource hints.

**Learning:** LCP images in hero banners often suffer from late discovery if they are background images or deeply nested.
**Action:** Use `<link rel="preload" as="image">` for the specific hero image to ensure it starts downloading immediately, even before the CSS is fully parsed.

**Learning:** Indiscriminate lazy loading can hurt performance if applied above the fold, but comprehensive application to *all* below-the-fold assets in long-scrolling templates is critical for reducing initial payload.
**Action:** Use visual inspection to define the "fold" and strictly apply `loading="lazy"` only to elements below it.

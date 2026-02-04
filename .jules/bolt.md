## 2025-05-14 - Coordinate-Based Lazy Loading
**Learning:** In static templates, using Playwright to programmatically fetch image coordinates is a robust method for distinguishing between above-the-fold and below-the-fold assets. This allows for automated bulk application of `loading="lazy"` without risking LCP regressions.
**Action:** Use browser-based coordinate audits to safely target below-the-fold images for lazy loading and async decoding.

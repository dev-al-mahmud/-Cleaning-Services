## 2026-02-05 - Visual Audit for Image Optimization
**Learning:** In legacy static templates lacking a build pipeline, using Playwright to audit DOM element coordinates (top/left) allows for surgical application of `loading="lazy"` to below-the-fold images while excluding LCP-critical assets above the fold.
**Action:** Use a coordinate-based audit script before applying lazy loading to ensure performance gains don't come at the cost of LCP regressions.

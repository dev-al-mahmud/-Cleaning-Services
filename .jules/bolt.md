## 2024-06-18 - Optimized critical path and resource loading
**Learning:** Removing render-blocking `@import` from a global CSS file can cause visual regressions on other pages if they aren't updated with corresponding `<link>` tags. Additionally, lazy loading above-the-fold images can harm LCP.
**Action:** Always verify if a CSS file is shared across multiple pages. When removing global resources, add a documentation note in the CSS file and update all consumer HTML files. Specifically exclude LCP elements from lazy loading and use `fetchpriority="high"`.

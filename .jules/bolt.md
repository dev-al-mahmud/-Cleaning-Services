## 2026-02-02 - [Automated Image Visibility Audit]
**Learning:** In a static template without a build system, automating the identification of below-fold images using a browser-based coordinate check (Playwright) is more reliable than manual estimation for protecting LCP while maximizing data deferral.
**Action:** Use a DOM-coordinate-based audit script to programmatically determine image visibility before applying 'loading="lazy"'.

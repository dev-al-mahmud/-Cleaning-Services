
## 2025-05-14 - Optimizing font delivery and asset loading
**Learning:** Render-blocking @import in CSS is a major performance bottleneck in legacy templates. In static sites without a build step, using Playwright to identify fold coordinates allows for precise, automated application of lazy loading and decoding attributes to below-the-fold images without impacting LCP.
**Action:** Always prefer <link> with preconnect for fonts and use browser-based coordinate audits to safely implement image deferral strategies.

## 2026-01-31 - DOM XSS in Contact Form Handler
**Vulnerability:** AJAX responses from the server were being injected directly into the DOM using `.innerHTML` in `assets/js/main.js`.
**Learning:** Even simple success/error messages from a server can be a vector for XSS if they contain user-supplied data (e.g., "Hello <script>...").
**Prevention:** Always use `.textContent` or jQuery's `.text()` when inserting dynamic content that doesn't strictly require HTML parsing.

## 2026-01-31 - CSP Implementation in Static Template
**Vulnerability:** Missing Content Security Policy (CSP) allowed potential script injection and clickjacking.
**Learning:** Static templates often rely heavily on inline styles and external CDNs (Google Fonts, YouTube), requiring a balanced CSP that uses `style-src 'unsafe-inline'` while keeping `script-src` restricted to trusted domains and `'self'`.
**Prevention:** Use a `<meta>` tag for CSP in static sites to provide baseline protection when server-side headers are not configurable.

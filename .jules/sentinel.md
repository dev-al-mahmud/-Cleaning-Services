## 2025-02-02 - DOM XSS Mitigation in Contact Form
**Vulnerability:** The contact form handler in `assets/js/main.js` was using `.innerHTML` to inject server responses into the DOM. This could allow an attacker to execute arbitrary JavaScript if the server response was compromised or if input was not properly sanitized.
**Learning:** Legacy templates often use `.innerHTML` for convenience when displaying feedback messages. Even if the backend is trusted, this pattern is a security risk.
**Prevention:** Always use `.text()` instead of `.innerHTML` or `.html()` when injecting data that doesn't strictly need to be rendered as HTML. If HTML is required, use a sanitization library.

## 2025-02-02 - Content Security Policy (CSP) Implementation
**Vulnerability:** The application lacked a Content Security Policy, making it vulnerable to various injection attacks and unauthorized resource loading.
**Learning:** Static templates without inline scripts can support a restrictive CSP. However, legacy use of inline `style` attributes necessitates `'unsafe-inline'` for `style-src`.
**Prevention:** Implement a strict CSP from the start of development to identify and eliminate the need for insecure directives like `'unsafe-inline'`.

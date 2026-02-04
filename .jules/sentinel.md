## 2025-05-15 - DOM XSS Mitigation in Contact Form
**Vulnerability:** DOM XSS via `.innerHTML` in AJAX success callback.
**Learning:** Legacy jQuery code often uses `.innerHTML` or `.html()` to inject server responses, which can be exploited if the response is not properly sanitized.
**Prevention:** Use `.text()` instead of `.innerHTML` to ensure responses are rendered as plain text.

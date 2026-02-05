## 2025-05-14 - DOM XSS in Contact Form Handler
**Vulnerability:** A DOM XSS vulnerability was found in `assets/js/main.js` where the server response from an AJAX post request was directly injected into the page using `.innerHTML`.
**Learning:** Static templates often include generic form handling logic that may not be used in the main page but exists in the codebase. These handlers can be a source of XSS if they don't properly sanitize or escape server-provided data.
**Prevention:** Always use `.text()` or `.textContent` instead of `.innerHTML` when displaying data that originates from an external source (like a server response) unless the data is explicitly intended to be HTML and has been properly sanitized.

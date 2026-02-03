## 2025-05-14 - DOM XSS in AJAX Success Handler

**Vulnerability:** A DOM-based Cross-Site Scripting (XSS) vulnerability was identified in the contact form handler in `assets/js/main.js`. The script was using `.innerHTML` to inject raw server responses directly into the page, allowing for execution of arbitrary JavaScript if the response contained malicious tags.

**Learning:** Static templates often use simple AJAX handlers that assume the server returns safe strings. In this project, the response from the contact form was being rendered as HTML, which is a common sink for DOM XSS.

**Prevention:** Always treat data from external sources (even your own server responses) as untrusted. Use jQuery's `.text()` or native `textContent` to render data as plain text unless HTML rendering is explicitly required and the data is sanitized. Added security comments to the code to warn future developers.

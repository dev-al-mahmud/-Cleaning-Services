
## 2024-07-25 - Maintainability Over Premature Optimization

**Learning:** I attempted to improve performance by minifying a JavaScript file and committing the result (`main.min.js`) directly to the repository. The code review correctly identified this as a maintainability anti-pattern. Committing compiled assets without a corresponding build process makes the original source file an orphan and creates significant friction for future developers.

**Action:** I must never commit compiled, minified, or transpiled assets directly to source control if the original source exists in the repo. Instead, I should propose adding a proper build step (e.g., via an npm script) to generate these assets. If that's too large of a change, I must find a different optimization that doesn't sacrifice code quality or maintainability.

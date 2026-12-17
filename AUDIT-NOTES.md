# Local audit fixes

These changes are local and have not been pushed or deployed. They do not change the audit rules or the supplied score. Local checks are not GEO.new pass results.

## Preview and build

- Run `python scripts/preview.py`, then open <http://127.0.0.1:8001/> or <http://127.0.0.1:8001/about.html>.
- Install build dependencies with `npm ci`. Rebuild the checked-in stylesheet with `npm run build:css` after changing Tailwind classes. GitHub Pages serves the generated CSS without a Node runtime.
- `scripts/preview.py` sends security headers locally. It does **not** configure production HTTP headers. The HTML CSP and referrer policy also apply when static files are served on GitHub Pages.

## Requested actions, in supplied order

| # | Action | Local result / remaining dependency |
| --- | --- | --- |
| 1 | ACC-20: llms.txt | Added readable content and links to real site resources. |
| 2 | S06: canonical | Homepage declares `https://shinseiwex.github.io/`; About declares its own URL. |
| 3 | CIT-02, CIT-03: quotable sections | Added direct opening and counts derived from the existing lists. GEO section scores remain unverified until deployment and audit. |
| 4 | ENT-08: own domain | Not implemented. Owner has no custom domain at present. No CNAME invented. |
| 5 | SEC-03: headers | Local preview sends all requested headers; static HTML includes CSP and referrer policy. Production still requires hosting or a proxy that can send the headers. GitHub Pages repository files cannot configure arbitrary response headers; an unsupported `_headers` file would not fix this. |
| 6 | CIT-04: answer-first | Static introductory paragraph directly follows the H1, before the decorative type animation. |
| 7 | S05: description | Exactly one concise description per page. |
| 8 | SCH-06: entity | Person node uses the existing name, canonical URL and verified repository-owner profile. The newly created RK monogram is its image. Person uses `image`, not the Organization-specific `logo` property; no organization invented. |
| 9 | A11Y-04: labels | Terminal input has an associated label. The transient copy textarea also has an accessible name. |
| 10 | PERF-02: scripts | Removed the Tailwind runtime and configuration script from the head. CSS is compiled locally; executable scripts are local and at the end of the body. |
| 11 | SCH-02: structured data | Valid JSON-LD describes Person, WebSite and ProfilePage with linked IDs. |
| 12 | EAT-05: depth | Added useful instructions for all six existing commands and all three existing contact fields, plus a profile page. No work dates, accomplishments or experience duration invented. |
| 13 | CORE-11: favicon | Added a local SVG RK monogram and icon declarations. |
| 14 | LINK-08: internal links | Footer links to the real About page, which links back to the homepage. |
| 15 | CONT-02: readability | New paragraphs use short sentences. Existing biographical wording is retained as requested. A grade of 12 or below has not been measured or claimed. |
| 16 | ENT-04: three profiles | Only the verified GitHub profile is linked. Owner has no additional profiles to supply at present; the three-platform requirement is unresolved. |
| 17 | PERF-03: preconnect | Removed the Tailwind third-party request. Existing Google Fonts origins retain preconnect hints. |
| 18 | SCH-10: WebSite | Homepage declares a WebSite node with name and URL. |
| 19 | A11Y-05: skip link | First focusable link targets the focusable main region and becomes visible on keyboard focus. |
| 20 | CIT-08: figures | Added factual counts: four skills, two work entries, six commands, three contact fields. A2 remains the only claimed foreign-language level. |
| 21 | EAT-08, EAT-10: About | Added About and its footer link. The audit catalog's EAT-10 concerns privacy/terms, so an About link alone must not be reported as passing EAT-10. No legal policy invented. |
| 22 | EAT-16: trust | Existing named reference is preserved. No certificates, testimonials or rating values were supplied. No AggregateRating invented. |

## Verification limits

The owner explicitly requested preview before push. Consequently a public audit of `https://shinseiwex.github.io/` still measures the previously deployed version. The live audit was requested again via the official GEO.new CLI; its results must be distinguished from local validation and cannot confirm these unpublished fixes.

The new live audit is `aud_76650d97e2eb0a688cc0e7e96f2e836a` (rules `geo-new-rules-v23`). It returned 57/100 and status `partial`; browser timing and some other measurements were unavailable. This is not a pass for the unpublished version. Its JSON snapshot is saved outside the repository at `D:\Developments\shinseiwex-live-audit.json`.

Local checks confirmed HTTP 200 and the five response headers on preview resources, valid JSON-LD, all five language choices, menu open/close behavior, one H1/description/canonical per page, labeled inputs, and valid local resource links. The initial rendered English main content contains 399 words on the homepage. Desktop and About screenshots were inspected. `git diff --check` is clean.

A real Chrome run at a 390px viewport also verified flag clicks, terminal submission, mobile menu behavior, About translation and no horizontal page overflow. It recorded no JavaScript errors or CSP rejection messages. The mobile screenshot was inspected.

The interface still defaults to English and offers Turkish, German, Japanese and Russian. New visible text is included in the same translation mechanism. Existing resume facts, contact details, named institutions, reference and flag picker are retained.

References: [GEO.new check catalog](https://geo.new/docs), [GEO.new CLI](https://geo.new/agents), [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [CSP frame-ancestors must be an HTTP header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors).

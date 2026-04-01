# Security Alerts PoC

A **deliberately vulnerable** React + TypeScript application for demonstrating GitHub security scanning alerts.

> ⚠️ **WARNING**: This repo contains intentional security vulnerabilities. Do NOT deploy to production or use any of this code in real applications.

## Purpose

This project is designed to trigger alerts across all three GitHub security scanning surfaces:

| Scanner | What it finds here |
|---|---|
| **Dependabot** | Vulnerable npm dependencies with known CVEs |
| **CodeQL** | XSS, SQL injection, command injection, open redirect, code injection, hardcoded credentials |
| **Secret Scanning** | Hardcoded API keys, tokens, and passwords |

## Vulnerabilities Included

### Vulnerable Dependencies (Dependabot alerts)
| Package | Version | CVE |
|---|---|---|
| `axios` | 0.19.0 | CVE-2020-28168 (SSRF) |
| `lodash` | 4.17.4 | CVE-2018-3721, CVE-2021-23337 (prototype pollution) |
| `marked` | 0.3.6 | CVE-2022-21681 (XSS) |
| `jsonwebtoken` | 8.4.0 | CVE-2022-23529 (algorithm confusion) |
| `serialize-javascript` | 2.1.0 | CVE-2020-7660 (XSS) |
| `node-fetch` | 2.6.0 | CVE-2022-0235 (exposure of sensitive info) |
| `minimist` | 1.2.0 | CVE-2020-7598 (prototype pollution) |
| `handlebars` | 4.5.2 | CVE-2019-19919, CVE-2021-23369 (template injection) |
| `tar` | 4.4.8 | CVE-2021-32803 (path traversal) |
| `ws` | 6.2.0 | CVE-2021-32640 (ReDoS) |
| `js-yaml` | 3.12.0 | CVE-2019-10744 (prototype pollution) |
| `xml2js` | 0.4.17 | CVE-2023-0842 (XXE) |
| `path-parse` | 1.0.6 | CVE-2021-23343 (ReDoS) |

### Code Vulnerabilities (CodeQL alerts)
- **XSS** — `dangerouslySetInnerHTML` with unsanitized user input (`CommentRenderer.tsx`)
- **XSS** — `document.write` with URL parameter (`CommentRenderer.tsx`)
- **XSS** — `innerHTML` assignment without sanitization (`security.ts`)
- **SQL Injection** — string concatenation in query building (`client.ts`)
- **Code Injection** — `eval()` with user input (`client.ts`)
- **Open Redirect** — `window.location.href` with `returnUrl` param (`client.ts`)
- **Command Injection** — `shelljs.exec()` with user input (`server/index.ts`)
- **Path Traversal** — unvalidated filename in `readFileSync` (`server/index.ts`)
- **Missing Origin Check** — `postMessage` handler without `event.origin` validation (`security.ts`)
- **JWT Bypass** — using `jwt.decode()` instead of `jwt.verify()` (`security.ts`)

### Hardcoded Secrets (Secret Scanning alerts)
- AWS Access Key ID + Secret Access Key
- Stripe live secret key
- GitHub personal access token
- SendGrid API key
- Database connection string with credentials
- JWT signing secret

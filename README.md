# Accessibility Baseline and Repository Architecture Audit

An accessibility audit of a public service website, plus a setup-ready monorepo.

- [Audit report](docs/audit-report.md)
- [Audit worksheet (CSV)](docs/accessibility-audit.csv)
- [Architecture](docs/architecture.md)

## Local setup
Requires Node.js 18 or newer. There are no third-party dependencies.

```bash
npm start    # http://localhost:3000
npm test
```

## Structure
```
.
├── client/          Browser UI (HTML, CSS, JavaScript)
│   └── src/
├── server/          HTTP API and static file serving
│   └── src/
├── docs/            Audit report, architecture, screenshots
├── test/            Automated tests
└── package.json     Workspace root
```

## Boundaries
| Part | Owns | Must not |
|---|---|---|
| `client/` | Markup, styling, user interaction | Import server code |
| `server/src/issues.js` | Validation and data rules | Know about HTTP |
| `server/src/app.js` | Routing, requests, responses | Hold data rules |
| `test/` | Behaviour checks through the API | Depend on a running server |

## First vertical feature slice: log an accessibility issue
1. The user submits a title and priority in the form.
2. The client sends `POST /api/issues`.
3. The server validates and stores the issue.
4. The client adds it to the list and announces the result to screen readers.

Data is held in memory and resets when the server restarts.

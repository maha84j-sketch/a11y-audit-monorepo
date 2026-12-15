# Architecture

```
Browser (client/src)
   |  GET /, GET /api/issues, POST /api/issues
server/src/app.js      (HTTP)
   |
server/src/issues.js   (rules, in-memory store)
```

## Decisions
- **No framework or dependencies:** quick to set up and easy to review.
- **In-memory storage:** enough for the first slice; a database can replace the store later.
- **One origin:** the server also serves the client, so no CORS setup is needed.

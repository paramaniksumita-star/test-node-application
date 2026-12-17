# Test Node.js Application

A minimal HTTP service for testing structured logs and error notifications.

## Run locally

```powershell
node app.js
```

The service listens on port `3021` by default. `SERVICE_NAME` defaults to
`test-node-application`, which must match the application's onboarding name
and the Elasticsearch `service.name` field.

| Route | Result |
| --- | --- |
| `GET /health` | Health check and info log |
| `GET /success` | Successful response and info log |
| `GET /error` | HTTP 500 response and structured error log |
<<<<<<< HEAD
| `GET /coding-error` | Reproducible null-profile `TypeError` for agent/fix testing |

From the repository root, rebuild and start both test services:
```powershell
docker compose up -d --build test-node-application test-python-application
```

Trigger and inspect the coding-error response:
```powershell
curl.exe -i http://localhost:3021/coding-error
```
It returns HTTP 500 and writes the stack trace and source line to the structured log. Expected diagnosis: `profile` is null before `profile.name` is read. Expected fix: use a null-safe access with a clear fallback value.
=======
>>>>>>> origin/main

Error logs are written as one JSON document per line to
`/app/logs/test-node-application.log` in Docker. The event includes a stack
trace plus `error.file.path` and `error.line.number` for source navigation.
Mount the log directory into Filebeat to ship these events to Elasticsearch.

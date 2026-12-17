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

Error logs are written as one JSON document per line to
`/app/logs/test-node-application.log` in Docker. The event includes a stack
trace plus `error.file.path` and `error.line.number` for source navigation.
Mount the log directory into Filebeat to ship these events to Elasticsearch.

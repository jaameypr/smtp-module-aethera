# SMTP Module for Aethera

Optional SMTP mail service that provides transactional email sending for Aethera.

## What it does

- Sends password-reset emails when an admin resets a user's password
- Provides a generic `/api/mail/send` endpoint for future mail types
- All SMTP settings are configurable from the Aethera module detail view

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/actuator/health` | Health check (no auth) |
| POST | `/api/mail/send` | Send raw HTML email |
| POST | `/api/mail/password-reset` | Send password-reset email using built-in template |

## Environment Variables

Configured via the Aethera module detail window:

| Variable | Default | Description |
|----------|---------|-------------|
| `SMTP_HOST` | — | SMTP server hostname (required) |
| `SMTP_PORT` | `587` | SMTP port |
| `SMTP_TLS` | `false` | Use SSL/TLS (true = port 465, false = STARTTLS) |
| `SMTP_AUTH` | `true` | Enable SMTP authentication |
| `SMTP_USERNAME` | — | SMTP username / email |
| `SMTP_PASSWORD` | — | SMTP password (secret) |
| `SMTP_SENDER` | `noreply@aethera.local` | From address |
| `APP_NAME` | `Aethera` | App name used in mail subjects and body |
| `AETHERA_API_KEY` | — | Auto-injected by Aethera for module authentication |

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

# Login & Registration App

A clean, zero-dependency email login and registration web app built with Node.js, HTML, CSS, and vanilla JavaScript.

## Run locally

Requires Node.js 18+.

```bash
npm start
```

Then open http://127.0.0.1:3000 in your browser.

## Run tests

```bash
npm test
```

## Features

- **Email registration** with validation, duplicate-account check, confirm password matching, and a live password strength meter.
- **Sign in & sign out** with "Keep me signed in" session option and password visibility toggles.
- **Password reset request flow** with non-enumerating responses (email delivery is intentionally left unconfigured for local demo use).
- **Responsive light & dark theme** with keyboard and screen-reader accessibility.

## Security highlights

- **Salted `scrypt` password hashing** (`crypto.scrypt` + 16-byte random salt) verified via `crypto.timingSafeEqual`.
- **Uniform login timing** (dummy `scrypt` check when an email is unknown) and generic invalid-credential messages.
- **Server-side sessions** using random 256-bit tokens (only SHA-256 hashes kept in memory) with `HttpOnly; SameSite=Strict` cookies.
- **Rate limiting & temporary lockout** (per-IP request cap and 15-minute lockout after 5 failed sign-in attempts).
- **CSRF & XSS defenses**: `X-Requested-With: fetch` + `Origin` check, strict `Content-Security-Policy` with no inline scripts/styles, and safe `textContent` DOM rendering.
- **Hardened HTTP headers**: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Cache-Control: no-store` on `/api/*`.

## Production checklist

Before deploying publicly:

1. Serve over **HTTPS** with `NODE_ENV=production` so session cookies include the `Secure` attribute.
2. Replace `data/users.json` and the in-memory session map with a persistent database (e.g., PostgreSQL) and session store (e.g., Redis).
3. Wire `/api/forgot-password` to a transactional email provider with single-use, expiring reset tokens.
4. Put the app behind a reverse proxy configured for TLS termination and trusted client IP forwarding.

'use strict';

const http = require('node:http');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC_DIR = path.join(__dirname, 'public');
const DEFAULT_DATA_FILE = path.join(__dirname, 'data', 'users.json');

const COOKIE_NAME = 'auth_session';
const MAX_BODY_BYTES = 16 * 1024;
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const REMEMBER_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
const LOGIN_MAX_FAILURES = 5;
const LOGIN_LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes
const RATE_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_MAX_REQUESTS = 20;

const SCRYPT_OPTIONS = { N: 16384, r: 8, p: 1 };
const SCRYPT_KEY_LENGTH = 64;
const SALT_BYTES = 16;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Pre-computed dummy scrypt hash used to keep login timing uniform when an email is not found.
const DUMMY_SALT = crypto.randomBytes(SALT_BYTES).toString('hex');
const DUMMY_HASH_HEX = crypto.scryptSync(
  crypto.randomBytes(32).toString('hex'),
  DUMMY_SALT,
  SCRYPT_KEY_LENGTH,
  SCRYPT_OPTIONS
).toString('hex');
const DUMMY_PASSWORD_RECORD = `scrypt$${SCRYPT_OPTIONS.N}$${SCRYPT_OPTIONS.r}$${SCRYPT_OPTIONS.p}$${DUMMY_SALT}$${DUMMY_HASH_HEX}`;

function normalizeEmail(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim().toLowerCase();
}

function isValidEmail(email) {
  if (!email || email.length > 254) return false;
  if (!EMAIL_PATTERN.test(email)) return false;
  if (/[\u0000-\u001F\u007F]/.test(email)) return false;
  const [local, domain] = email.split('@');
  if (!local || !domain || local.length > 64 || domain.length > 253) return false;
  if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
  if (domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) return false;
  return true;
}

function validatePassword(password, email) {
  if (typeof password !== 'string') {
    return 'Password is required.';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters long.';
  }
  if (password.length > 128) {
    return 'Password must be 128 characters or fewer.';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must include at least one lowercase letter.';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must include at least one uppercase letter.';
  }
  if (!/[0-9]/.test(password)) {
    return 'Password must include at least one number.';
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return 'Password must include at least one special character.';
  }
  if (email) {
    const lowerPass = password.toLowerCase();
    const localPart = email.split('@')[0] || '';
    if (lowerPass === email || (localPart.length >= 4 && lowerPass === localPart)) {
      return 'Password cannot be the same as your email address.';
    }
  }
  return null;
}

function scryptAsync(password, salt, keyLen, options) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, keyLen, options, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey);
    });
  });
}

async function hashPassword(password) {
  const salt = crypto.randomBytes(SALT_BYTES).toString('hex');
  const derived = await scryptAsync(password, salt, SCRYPT_KEY_LENGTH, SCRYPT_OPTIONS);
  return `scrypt$${SCRYPT_OPTIONS.N}$${SCRYPT_OPTIONS.r}$${SCRYPT_OPTIONS.p}$${salt}$${derived.toString('hex')}`;
}

async function verifyPassword(password, storedRecord) {
  const parts = typeof storedRecord === 'string' ? storedRecord.split('$') : [];
  if (parts.length !== 6 || parts[0] !== 'scrypt') {
    return false;
  }
  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  const salt = parts[4];
  const expectedHex = parts[5];

  if (!Number.isInteger(N) || !Number.isInteger(r) || !Number.isInteger(p) || !salt || !expectedHex) {
    return false;
  }

  const expected = Buffer.from(expectedHex, 'hex');
  const actual = await scryptAsync(password, salt, expected.length, { N, r, p });
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

function sha256(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function sanitizeUser(user) {
  return {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
    lastLoginAt: user.lastLoginAt,
  };
}

function applySecurityHeaders(res, isApi) {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  if (isApi) {
    res.setHeader('Cache-Control', 'no-store');
  }
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    ...extraHeaders,
  });
  res.end(body);
}

function parseCookies(cookieHeader) {
  const cookies = Object.create(null);
  if (!cookieHeader || typeof cookieHeader !== 'string') return cookies;
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    const val = pair.slice(idx + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val);
      } catch {
        cookies[key] = val;
      }
    }
  }
  return cookies;
}

function buildSessionCookie(token, maxAgeSeconds, secureCookies) {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Strict',
    'Path=/',
  ];
  if (typeof maxAgeSeconds === 'number') {
    parts.push(`Max-Age=${Math.max(0, Math.floor(maxAgeSeconds))}`);
  }
  if (secureCookies) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

function clearSessionCookie(secureCookies) {
  return buildSessionCookie('', 0, secureCookies);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const contentType = req.headers['content-type'] || '';
    if (!contentType.toLowerCase().startsWith('application/json')) {
      const err = new Error('Content-Type must be application/json.');
      err.statusCode = 415;
      reject(err);
      return;
    }

    let size = 0;
    const chunks = [];
    let aborted = false;

    req.on('data', (chunk) => {
      if (aborted) return;
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        aborted = true;
        const err = new Error('Request body is too large.');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (aborted) return;
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          const err = new Error('Request body must be a JSON object.');
          err.statusCode = 400;
          reject(err);
          return;
        }
        resolve(parsed);
      } catch {
        const err = new Error('Invalid JSON payload.');
        err.statusCode = 400;
        reject(err);
      }
    });

    req.on('error', () => {
      if (!aborted) {
        const err = new Error('Failed to read request body.');
        err.statusCode = 400;
        reject(err);
      }
    });
  });
}

function verifyCsrfRequest(req) {
  if (req.headers['x-requested-with'] !== 'fetch') {
    return false;
  }
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      const parsedOrigin = new URL(origin);
      if (parsedOrigin.host !== host) {
        return false;
      }
    } catch {
      return false;
    }
  }
  return true;
}

class UserStore {
  constructor(filePath) {
    this.filePath = filePath;
    this.users = [];
    this.load();
  }

  load() {
    try {
      if (!fs.existsSync(this.filePath)) {
        this.users = [];
        return;
      }
      const raw = fs.readFileSync(this.filePath, 'utf8');
      const parsed = JSON.parse(raw);
      this.users = Array.isArray(parsed.users) ? parsed.users : [];
    } catch {
      this.users = [];
    }
  }

  save() {
    const dir = path.dirname(this.filePath);
    fs.mkdirSync(dir, { recursive: true });
    const tmpPath = `${this.filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
    const payload = JSON.stringify({ users: this.users }, null, 2);
    fs.writeFileSync(tmpPath, payload, { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmpPath, this.filePath);
  }

  findByEmail(email) {
    return this.users.find((u) => u.email === email) || null;
  }

  findById(id) {
    return this.users.find((u) => u.id === id) || null;
  }

  create({ email, passwordHash }) {
    const now = new Date().toISOString();
    const user = {
      id: crypto.randomUUID(),
      email,
      passwordHash,
      createdAt: now,
      lastLoginAt: now,
    };
    this.users.push(user);
    this.save();
    return user;
  }

  updateLastLogin(id) {
    const user = this.findById(id);
    if (!user) return null;
    user.lastLoginAt = new Date().toISOString();
    this.save();
    return user;
  }
}

function createAuthServer(options = {}) {
  const dataFile = options.dataFile || DEFAULT_DATA_FILE;
  const secureCookies = Boolean(
    options.secureCookies !== undefined
      ? options.secureCookies
      : process.env.NODE_ENV === 'production'
  );
  const store = new UserStore(dataFile);
  const sessions = new Map(); // tokenHash -> { userId, expiresAt, rememberMe }
  const ipRequests = new Map(); // ip -> number[] timestamps
  const failedLogins = new Map(); // email -> { count, firstAttemptAt, lockedUntil }

  function pruneExpired() {
    const now = Date.now();
    for (const [key, session] of sessions.entries()) {
      if (session.expiresAt <= now) sessions.delete(key);
    }
    for (const [ip, timestamps] of ipRequests.entries()) {
      const recent = timestamps.filter((t) => now - t < RATE_WINDOW_MS);
      if (recent.length === 0) ipRequests.delete(ip);
      else ipRequests.set(ip, recent);
    }
    for (const [email, entry] of failedLogins.entries()) {
      const lockExpired = !entry.lockedUntil || entry.lockedUntil <= now;
      const windowExpired = now - entry.firstAttemptAt > LOGIN_LOCKOUT_MS;
      if (lockExpired && windowExpired) failedLogins.delete(email);
    }
  }

  const cleanupTimer = setInterval(pruneExpired, 5 * 60 * 1000);
  cleanupTimer.unref();

  function isRateLimited(ip) {
    const now = Date.now();
    const history = (ipRequests.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
    history.push(now);
    ipRequests.set(ip, history);
    return history.length > RATE_MAX_REQUESTS;
  }

  function getLockoutRemainingSeconds(email) {
    const entry = failedLogins.get(email);
    if (!entry || !entry.lockedUntil) return 0;
    const remainingMs = entry.lockedUntil - Date.now();
    if (remainingMs <= 0) {
      failedLogins.delete(email);
      return 0;
    }
    return Math.ceil(remainingMs / 1000);
  }

  function recordFailedLogin(email) {
    const now = Date.now();
    let entry = failedLogins.get(email);
    if (!entry || now - entry.firstAttemptAt > LOGIN_LOCKOUT_MS) {
      entry = { count: 0, firstAttemptAt: now, lockedUntil: 0 };
    }
    entry.count += 1;
    if (entry.count >= LOGIN_MAX_FAILURES) {
      entry.lockedUntil = now + LOGIN_LOCKOUT_MS;
    }
    failedLogins.set(email, entry);
  }

  function createSession(userId, rememberMe) {
    const rawToken = crypto.randomBytes(32).toString('base64url');
    const ttlMs = rememberMe ? REMEMBER_TTL_MS : SESSION_TTL_MS;
    sessions.set(sha256(rawToken), {
      userId,
      expiresAt: Date.now() + ttlMs,
      rememberMe,
    });
    const maxAgeSeconds = rememberMe ? Math.floor(ttlMs / 1000) : undefined;
    return buildSessionCookie(rawToken, maxAgeSeconds, secureCookies);
  }

  function getAuthenticatedSession(req) {
    const cookies = parseCookies(req.headers.cookie);
    const rawToken = cookies[COOKIE_NAME];
    if (!rawToken) return null;
    const tokenHash = sha256(rawToken);
    const session = sessions.get(tokenHash);
    if (!session) return null;
    if (session.expiresAt <= Date.now()) {
      sessions.delete(tokenHash);
      return null;
    }
    const user = store.findById(session.userId);
    if (!user) {
      sessions.delete(tokenHash);
      return null;
    }
    return { tokenHash, session, user };
  }

  function serveStatic(req, res, pathname) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendJson(res, 405, { error: 'Method not allowed.' });
      return;
    }

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(pathname);
    } catch {
      sendJson(res, 400, { error: 'Bad request.' });
      return;
    }

    if (decodedPath.includes('\0')) {
      sendJson(res, 400, { error: 'Bad request.' });
      return;
    }

    const relativePath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
    const resolvedPath = path.resolve(PUBLIC_DIR, relativePath);
    if (!resolvedPath.startsWith(PUBLIC_DIR + path.sep)) {
      sendJson(res, 403, { error: 'Forbidden.' });
      return;
    }

    fs.stat(resolvedPath, (statErr, stats) => {
      if (statErr || !stats.isFile()) {
        sendJson(res, 404, { error: 'Not found.' });
        return;
      }
      const ext = path.extname(resolvedPath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': stats.size,
        'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      fs.createReadStream(resolvedPath).pipe(res);
    });
  }

  async function handleApi(req, res, pathname) {
    const clientIp = req.socket.remoteAddress || 'unknown';

    if (pathname === '/api/me' && req.method === 'GET') {
      const auth = getAuthenticatedSession(req);
      if (!auth) {
        sendJson(res, 401, { error: 'Not authenticated.' });
        return;
      }
      sendJson(res, 200, {
        user: sanitizeUser(auth.user),
        session: {
          expiresAt: new Date(auth.session.expiresAt).toISOString(),
          rememberMe: auth.session.rememberMe,
        },
      });
      return;
    }

    if (req.method !== 'POST') {
      sendJson(res, 405, { error: 'Method not allowed.' });
      return;
    }

    if (!verifyCsrfRequest(req)) {
      sendJson(res, 403, { error: 'Request blocked by security policy.' });
      return;
    }

    if (pathname === '/api/logout') {
      const cookies = parseCookies(req.headers.cookie);
      const rawToken = cookies[COOKIE_NAME];
      if (rawToken) {
        sessions.delete(sha256(rawToken));
      }
      sendJson(res, 200, { ok: true }, { 'Set-Cookie': clearSessionCookie(secureCookies) });
      return;
    }

    if (isRateLimited(clientIp)) {
      sendJson(
        res,
        429,
        { error: 'Too many requests. Please wait a minute and try again.' },
        { 'Retry-After': '60' }
      );
      return;
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      sendJson(res, err.statusCode || 400, { error: err.message });
      return;
    }

    if (pathname === '/api/register') {
      const email = normalizeEmail(body.email);
      const password = body.password;
      const confirmPassword = body.confirmPassword;

      if (!isValidEmail(email)) {
        sendJson(res, 400, { error: 'Please enter a valid email address.' });
        return;
      }

      const passwordError = validatePassword(password, email);
      if (passwordError) {
        sendJson(res, 400, { error: passwordError });
        return;
      }

      if (password !== confirmPassword) {
        sendJson(res, 400, { error: 'Passwords do not match.' });
        return;
      }

      if (store.findByEmail(email)) {
        sendJson(res, 409, {
          error: 'An account with this email already exists. Please sign in or reset your password.',
        });
        return;
      }

      const passwordHash = await hashPassword(password);
      const user = store.create({ email, passwordHash });
      const cookie = createSession(user.id, false);
      sendJson(
        res,
        201,
        {
          user: sanitizeUser(user),
          message: 'Account created successfully.',
        },
        { 'Set-Cookie': cookie }
      );
      return;
    }

    if (pathname === '/api/login') {
      const email = normalizeEmail(body.email);
      const password = typeof body.password === 'string' ? body.password : '';
      const rememberMe = body.rememberMe === true;

      if (!isValidEmail(email) || password.length === 0) {
        sendJson(res, 400, { error: 'Please enter your email address and password.' });
        return;
      }

      const lockRemaining = getLockoutRemainingSeconds(email);
      if (lockRemaining > 0) {
        sendJson(
          res,
          429,
          {
            error: `Too many failed sign-in attempts. Please try again in ${Math.ceil(lockRemaining / 60)} minute(s).`,
          },
          { 'Retry-After': String(lockRemaining) }
        );
        return;
      }

      const user = store.findByEmail(email);
      const hashToCheck = user ? user.passwordHash : DUMMY_PASSWORD_RECORD;
      const passwordMatches = await verifyPassword(password, hashToCheck);

      if (!user || !passwordMatches) {
        recordFailedLogin(email);
        sendJson(res, 401, { error: 'Invalid email or password.' });
        return;
      }

      failedLogins.delete(email);
      const updatedUser = store.updateLastLogin(user.id) || user;
      const cookie = createSession(updatedUser.id, rememberMe);
      sendJson(
        res,
        200,
        {
          user: sanitizeUser(updatedUser),
          message: 'Signed in successfully.',
        },
        { 'Set-Cookie': cookie }
      );
      return;
    }

    if (pathname === '/api/forgot-password') {
      const email = normalizeEmail(body.email);
      if (!isValidEmail(email)) {
        sendJson(res, 400, { error: 'Please enter a valid email address.' });
        return;
      }
      // Always return the same neutral message to prevent account enumeration.
      sendJson(res, 200, {
        message:
          'If an account matches that email address, password reset instructions would be sent. (Email delivery is not configured in this local demo.)',
      });
      return;
    }

    sendJson(res, 404, { error: 'Endpoint not found.' });
  }

  const server = http.createServer(async (req, res) => {
    let url;
    try {
      url = new URL(req.url || '/', 'http://localhost');
    } catch {
      applySecurityHeaders(res, true);
      sendJson(res, 400, { error: 'Invalid URL.' });
      return;
    }

    const isApi = url.pathname.startsWith('/api/');
    applySecurityHeaders(res, isApi);

    try {
      if (isApi) {
        await handleApi(req, res, url.pathname);
      } else {
        serveStatic(req, res, url.pathname);
      }
    } catch (err) {
      console.error('Unhandled server error:', err);
      if (!res.headersSent) {
        sendJson(res, 500, { error: 'An unexpected server error occurred.' });
      } else {
        res.end();
      }
    }
  });

  server.on('close', () => clearInterval(cleanupTimer));
  return server;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '127.0.0.1';
  const server = createAuthServer();
  server.listen(port, host, () => {
    console.log(`Auth app running at http://${host}:${port}`);
  });
}

module.exports = {
  createAuthServer,
  isValidEmail,
  validatePassword,
  hashPassword,
  verifyPassword,
};

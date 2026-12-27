'use strict';

const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createAuthServer } = require('../server');

async function startTestServer() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'auth-app-test-'));
  const dataFile = path.join(tempDir, 'users.json');
  const server = createAuthServer({ dataFile, secureCookies: false });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  return { server, baseUrl, tempDir, dataFile };
}

function getCookieHeader(response) {
  const setCookie = response.headers.get('set-cookie');
  if (!setCookie) return '';
  return setCookie.split(';')[0];
}

describe('Login and Registration Server', () => {
  let ctx;

  beforeEach(async () => {
    ctx = await startTestServer();
  });

  afterEach(async () => {
    await new Promise((resolve) => ctx.server.close(resolve));
    fs.rmSync(ctx.tempDir, { recursive: true, force: true });
  });

  it('serves the main page with strict security headers', async () => {
    const res = await fetch(`${ctx.baseUrl}/`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-security-policy'), /default-src 'self'/);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('x-frame-options'), 'DENY');
    const html = await res.text();
    assert.match(html, /Create account/);
    assert.match(html, /Sign in/);
  });

  it('registers a user, hashes the password, and sets an HttpOnly SameSite=Strict cookie', async () => {
    const password = 'Str0ng!Password#2026';
    const res = await fetch(`${ctx.baseUrl}/api/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'fetch',
      },
      body: JSON.stringify({
        email: 'Alice@Example.com',
        password,
        confirmPassword: password,
      }),
    });

    assert.equal(res.status, 201);
    const setCookie = res.headers.get('set-cookie');
    assert.match(setCookie, /HttpOnly/);
    assert.match(setCookie, /SameSite=Strict/);

    const data = await res.json();
    assert.equal(data.user.email, 'alice@example.com');
    assert.equal(data.user.passwordHash, undefined);

    const saved = fs.readFileSync(ctx.dataFile, 'utf8');
    assert.ok(!saved.includes(password), 'Raw password must never be saved to disk');
    assert.match(saved, /scrypt\$16384\$8\$1\$/);
  });

  it('rejects weak passwords, invalid emails, and mismatched confirmations', async () => {
    const badPayloads = [
      { email: 'not-an-email', password: 'Str0ng!Password', confirmPassword: 'Str0ng!Password' },
      { email: 'bob@example.com', password: 'short', confirmPassword: 'short' },
      { email: 'bob@example.com', password: 'NoSymbolPassword1', confirmPassword: 'NoSymbolPassword1' },
      { email: 'bob@example.com', password: 'Str0ng!Password', confirmPassword: 'Different!Password' },
    ];

    for (const payload of badPayloads) {
      const res = await fetch(`${ctx.baseUrl}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
        body: JSON.stringify(payload),
      });
      assert.equal(res.status, 400);
    }
  });

  it('prevents duplicate email registration', async () => {
    const payload = {
      email: 'dup@example.com',
      password: 'Str0ng!Password',
      confirmPassword: 'Str0ng!Password',
    };
    const first = await fetch(`${ctx.baseUrl}/api/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
      body: JSON.stringify(payload),
    });
    assert.equal(first.status, 201);

    const second = await fetch(`${ctx.baseUrl}/api/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
      body: JSON.stringify(payload),
    });
    assert.equal(second.status, 409);
  });

  it('authenticates sessions on /api/me and invalidates them on logout', async () => {
    const unauth = await fetch(`${ctx.baseUrl}/api/me`);
    assert.equal(unauth.status, 401);

    const reg = await fetch(`${ctx.baseUrl}/api/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
      body: JSON.stringify({
        email: 'session@example.com',
        password: 'Str0ng!Password',
        confirmPassword: 'Str0ng!Password',
      }),
    });
    const cookie = getCookieHeader(reg);

    const me = await fetch(`${ctx.baseUrl}/api/me`, { headers: { Cookie: cookie } });
    assert.equal(me.status, 200);
    const meData = await me.json();
    assert.equal(meData.user.email, 'session@example.com');

    const logout = await fetch(`${ctx.baseUrl}/api/logout`, {
      method: 'POST',
      headers: { 'X-Requested-With': 'fetch', Cookie: cookie },
    });
    assert.equal(logout.status, 200);

    const meAfter = await fetch(`${ctx.baseUrl}/api/me`, { headers: { Cookie: cookie } });
    assert.equal(meAfter.status, 401);
  });

  it('locks out repeated failed login attempts and uses generic error messages', async () => {
    await fetch(`${ctx.baseUrl}/api/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
      body: JSON.stringify({
        email: 'lock@example.com',
        password: 'Str0ng!Password',
        confirmPassword: 'Str0ng!Password',
      }),
    });

    const unknown = await fetch(`${ctx.baseUrl}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
      body: JSON.stringify({ email: 'nobody@example.com', password: 'Wrong!Password1' }),
    });
    assert.equal(unknown.status, 401);
    const unknownBody = await unknown.json();

    for (let i = 0; i < 5; i++) {
      const fail = await fetch(`${ctx.baseUrl}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
        body: JSON.stringify({ email: 'lock@example.com', password: 'Wrong!Password1' }),
      });
      assert.equal(fail.status, 401);
      const failBody = await fail.json();
      assert.equal(failBody.error, unknownBody.error);
    }

    const locked = await fetch(`${ctx.baseUrl}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
      body: JSON.stringify({ email: 'lock@example.com', password: 'Str0ng!Password' }),
    });
    assert.equal(locked.status, 429);
  });

  it('returns identical non-enumerating response for forgot-password', async () => {
    await fetch(`${ctx.baseUrl}/api/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
      body: JSON.stringify({
        email: 'known@example.com',
        password: 'Str0ng!Password',
        confirmPassword: 'Str0ng!Password',
      }),
    });

    const resA = await fetch(`${ctx.baseUrl}/api/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
      body: JSON.stringify({ email: 'known@example.com' }),
    });
    const resB = await fetch(`${ctx.baseUrl}/api/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
      body: JSON.stringify({ email: 'unknown@example.com' }),
    });

    assert.equal(resA.status, 200);
    assert.equal(resB.status, 200);
    assert.deepEqual(await resA.json(), await resB.json());
  });

  it('blocks state-changing requests missing the CSRF header', async () => {
    const res = await fetch(`${ctx.baseUrl}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'a@example.com', password: 'Str0ng!Password' }),
    });
    assert.equal(res.status, 403);
  });

  it('blocks path traversal attempts on static routes', async () => {
    const res = await fetch(`${ctx.baseUrl}/..%2Fserver.js`);
    assert.ok(res.status === 403 || res.status === 404);
  });
});

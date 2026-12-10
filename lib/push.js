/**
 * Staff push notifications via Firebase Cloud Messaging (fix-batch-29).
 *
 * Server-side sender for new-order alerts to staff phones. Uses the
 * firebase-admin SDK with a service-account key from the Render env var:
 *   FIREBASE_SERVICE_ACCOUNT — the whole service-account JSON (from
 *   Firebase console > Project settings > Service accounts > Generate
 *   new private key), pasted as ONE env var value. NEVER in chat,
 *   never in the repo — it is a full credential.
 *
 * The Firebase project is 'BM APP' (bm-app-13352), already holding the
 * Android + iOS apps for com.mstoreapp.ionic1647153158255.
 *
 * Safety: the SDK is required LAZILY and only when a send is attempted,
 * so a missing package, a missing env var, or a bad key can NEVER throw
 * at boot or crash the shop — every failure path returns
 * { sent: false, reason } instead. The order flow wraps the send too,
 * so a push failure can never fail an order.
 *
 * fb107: iOS tokens are RAW APNs device tokens (64 hex chars from the
 * Capacitor plugin), NOT FCM tokens — FCM rejects them with
 * messaging/invalid-registration-token, and the callers then PRUNED the
 * iOS token (that is why the 11:30 test showed 3 ✓ / 1 ✗ and the iOS
 * row vanished again). iOS tokens now go DIRECT to Apple Push
 * Notification service (HTTP/2 + ES256 JWT, Node built-ins only, no new
 * dependency) using the .p8 auth key from Render env:
 *   APNS_KEY — the .p8 PEM content (Apple key "Beauty and Me Push",
 *     Key ID SC8822P6KA), APNS_KEY_ID, APNS_TEAM_ID (769G2UW23P).
 *   NEVER in chat, never in the repo. Production endpoint only
 *   (api.push.apple.com) — the app is an App Store distribution build
 *   (aps-environment = production). APNs 410 Unregistered is the only
 *   prune signal for iOS tokens; every other APNs failure never prunes.
 */
'use strict';

let admin = null; // firebase-admin module, required lazily
let app = null; // initialized Firebase app
let initError = null; // set once when config is missing/invalid

function isPushConfigured() {
  return Boolean(process.env.FIREBASE_SERVICE_ACCOUNT);
}

function pushStatus() {
  if (!process.env.FIREBASE_SERVICE_ACCOUNT) return 'not_configured';
  if (initError) return initError;
  return app ? 'configured' : 'unknown';
}

// Parse the service-account JSON and initialise the Admin SDK once.
// Returns the app, or null (with initError set) when unusable.
function getApp() {
  if (app) return app;
  if (initError) return null;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT || '';
  if (!raw) {
    initError = 'not_configured';
    return null;
  }
  let creds;
  try {
    creds = JSON.parse(raw);
  } catch (e) {
    initError = 'invalid_config';
    console.log('[push] FIREBASE_SERVICE_ACCOUNT is not valid JSON — push disabled');
    return null;
  }
  if (!creds || typeof creds !== 'object' || !creds.project_id || !creds.private_key || !creds.client_email) {
    initError = 'invalid_config';
    console.log('[push] FIREBASE_SERVICE_ACCOUNT is missing project_id / private_key / client_email — push disabled');
    return null;
  }
  try {
    admin = require('firebase-admin');
    app = admin.initializeApp({ credential: admin.credential.cert(creds) });
  } catch (err) {
    initError = 'init_failed';
    console.log(`[push] Firebase Admin init failed: ${err.message} — push disabled`);
    return null;
  }
  return app;
}

// FCM error codes that mean the token is dead and should be pruned:
// the app was uninstalled, or the token was never valid.
const DEAD_TOKEN_CODES = new Set([
  'messaging/invalid-registration-token',
  'messaging/registration-token-not-registered',
]);

// App icon badge (fix-batch-32, Viber-style red number): the launcher
// badge is set from the FCM message itself — iOS via aps.badge, Android
// via android.notification.notificationCount. A badge is only attached
// when the caller supplies one (badge == null means "no badge field"),
// so sends without a badge are byte-for-byte what earlier batches sent.
// Badge 0 is a real value (clear the badge), never treated as "absent".
function badgeOverrides(badge) {
  if (badge == null || !Number.isFinite(Number(badge))) return {};
  const n = Math.max(0, Math.floor(Number(badge)));
  return {
    apns: { payload: { aps: { badge: n } } },
    android: { notification: { notificationCount: n } },
  };
}

function invalidTokensFrom(res, list) {
  const invalidTokens = [];
  (res.responses || []).forEach((r, i) => {
    if (!r.success && r.error && DEAD_TOKEN_CODES.has(r.error.code)) invalidTokens.push(list[i]);
  });
  return invalidTokens;
}

function sendFailure(err) {
  // FCM errors carry a code (e.g. app/invalid-credential) and a short
  // message — no credential or token values. Return both so the Manage
  // test-push diagnostic can say plainly WHY the send failed.
  const detail = String((err && err.message) || 'unknown error').slice(0, 200);
  console.log(`[push] FCM send failed: ${detail}`);
  return { sent: false, reason: 'send_failed', detail };
}

// ---------- Apple Push Notification service, direct (fb107) ----------
// iOS tokens are APNs device tokens, not FCM tokens — they can only be
// sent to Apple's HTTP/2 API. Node built-ins only (http2 + crypto);
// the .p8 key never leaves the server process.

function apnsKey() {
  let k = process.env.APNS_KEY || '';
  // Pasted keys sometimes carry literal \n instead of real newlines.
  if (k && k.indexOf('\n') === -1 && k.indexOf('\\n') !== -1) k = k.replace(/\\n/g, '\n');
  return k;
}

function apnsConfigured() {
  return Boolean(apnsKey() && process.env.APNS_KEY_ID && process.env.APNS_TEAM_ID);
}

function apnsStatus() {
  return apnsConfigured() ? 'configured' : 'not_configured';
}

function base64url(buf) {
  return Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

let apnsJwt = null;
let apnsJwtAt = 0;

// ES256 JWT for APNs (Apple allows a token up to 1h old; reuse ~50 min).
function getApnsJwt() {
  const now = Math.floor(Date.now() / 1000);
  if (apnsJwt && now - apnsJwtAt < 3000) return apnsJwt;
  const header = base64url(JSON.stringify({ alg: 'ES256', kid: process.env.APNS_KEY_ID, typ: 'JWT' }));
  const payload = base64url(JSON.stringify({ iss: process.env.APNS_TEAM_ID, iat: now }));
  const input = header + '.' + payload;
  const key = require('node:crypto').createPrivateKey(apnsKey());
  const sig = require('node:crypto').sign(null, Buffer.from(input), { key, dsaEncoding: 'ieee-p1363' });
  apnsJwt = input + '.' + base64url(sig);
  apnsJwtAt = now;
  return apnsJwt;
}

// One APNs send. Resolves { ok, dead, detail } — dead is true ONLY on
// 410 / Unregistered (the token is gone for good); anything else is a
// transient/config failure and must never prune the token.
function sendApnsOne(token, payload, pushType) {
  return new Promise((resolve) => {
    let jwt;
    try {
      jwt = getApnsJwt();
    } catch (e) {
      return resolve({ ok: false, dead: false, detail: 'jwt: ' + String((e && e.message) || e).slice(0, 120) });
    }
    let session;
    try {
      session = require('node:http2').connect('https://api.push.apple.com');
    } catch (e) {
      return resolve({ ok: false, dead: false, detail: 'connect failed' });
    }
    let done = false;
    const timer = setTimeout(() => {
      if (!done) { done = true; try { session.destroy(); } catch (e) {} resolve({ ok: false, dead: false, detail: 'timeout' }); }
    }, 10000);
    const finish = (r) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { session.close(); } catch (e) {}
      resolve(r);
    };
    session.on('error', (e) => finish({ ok: false, dead: false, detail: String((e && e.message) || 'session error').slice(0, 120) }));
    let req;
    try {
      req = session.request({
        ':method': 'POST',
        ':path': '/3/device/' + token,
        authorization: 'bearer ' + jwt,
        'apns-topic': 'com.beautyandme.app',
        'apns-push-type': pushType,
        'apns-priority': pushType === 'background' ? '5' : '10',
      });
    } catch (e) {
      return finish({ ok: false, dead: false, detail: 'request failed' });
    }
    let body = '';
    req.on('response', (headers) => {
      const status = headers[':status'];
      req.on('data', (c) => { body += c; });
      req.on('end', () => {
        if (status === 200) return finish({ ok: true });
        let reason = '';
        try { reason = JSON.parse(body || '{}').reason || ''; } catch (e) {}
        if (status === 410 || reason === 'Unregistered') return finish({ ok: false, dead: true, detail: '410 Unregistered' });
        return finish({ ok: false, dead: false, detail: status + ' ' + reason });
      });
    });
    req.on('error', (e) => finish({ ok: false, dead: false, detail: String((e && e.message) || 'request error').slice(0, 120) }));
    req.end(JSON.stringify(payload));
  });
}

// Send to APNs device tokens. Same result shape as sendToStaff so the
// callers can aggregate blindly. Tokens that are not 64 hex chars are
// counted as failures (never pruned — they are not APNs tokens at all).
async function sendApns(tokens, { title, body, data, badge, background } = {}) {
  if (!apnsConfigured()) return { sent: false, reason: 'apns_not_configured' };
  const valid = tokens.filter((t) => /^[0-9a-fA-F]{64}$/.test(t));
  const skipped = tokens.length - valid.length;
  if (!valid.length) return { sent: true, successCount: 0, failureCount: tokens.length, invalidTokens: [] };
  let payload;
  let pushType;
  if (background) {
    pushType = 'background';
    const n = Math.max(0, Math.floor(Number(badge) || 0));
    payload = { aps: { 'content-available': 1, badge: n } };
  } else {
    pushType = 'alert';
    const aps = { alert: { title: title || 'Beauty & Me', body: body || '' }, sound: 'default' };
    if (badge != null && Number.isFinite(Number(badge))) aps.badge = Math.max(0, Math.floor(Number(badge)));
    payload = { aps };
    if (data) for (const k of Object.keys(data)) payload[k] = data[k];
  }
  let successCount = 0;
  let failureCount = skipped;
  const invalidTokens = [];
  for (const tok of valid) {
    const r = await sendApnsOne(tok, payload, pushType);
    if (r.ok) {
      successCount++;
    } else {
      failureCount++;
      if (r.dead) invalidTokens.push(tok);
      else console.log(`[push] APNs send failed: ${r.detail || 'unknown'}`);
    }
  }
  return { sent: true, successCount, failureCount, invalidTokens };
}

// Callers may pass plain token strings (old behaviour: all FCM) or
// { token, platform } records — iOS records go to APNs, the rest to FCM.
function normalizeTokenList(tokens) {
  return (Array.isArray(tokens) ? tokens : [])
    .map((t) => (typeof t === 'string' ? { token: t, platform: 'android' } : (t && t.token ? { token: t.token, platform: t.platform || 'android' } : null)))
    .filter((r) => r && typeof r.token === 'string' && r.token.length > 0);
}

/**
 * Send one notification to many staff device tokens.
 * Options: { title, body, data, badge } — badge is the app icon badge
 * count for EVERY token in this send (callers group tokens per recipient
 * when counts differ). Returns { sent: true, successCount, failureCount,
 * invalidTokens } on a completed FCM call, or { sent: false, reason }
 * when nothing could be sent (not configured / no tokens / FCM rejected
 * the call). invalidTokens lists tokens FCM reports as dead — the caller
 * prunes them.
 */
async function sendToStaff(tokens, { title, body, data, badge } = {}) {
  const list = normalizeTokenList(tokens);
  if (!list.length) return { sent: false, reason: 'no_tokens' };
  const fcmTokens = list.filter((r) => r.platform !== 'ios').map((r) => r.token);
  const iosTokens = list.filter((r) => r.platform === 'ios').map((r) => r.token);
  let successCount = 0;
  let failureCount = 0;
  let sentAny = false;
  let firstReason = '';
  const invalidTokens = [];
  if (fcmTokens.length) {
    const r = await sendFcm(fcmTokens, { title, body, data, badge });
    if (r.sent) {
      sentAny = true;
      successCount += r.successCount || 0;
      failureCount += r.failureCount || 0;
      if (Array.isArray(r.invalidTokens)) invalidTokens.push(...r.invalidTokens);
    } else {
      firstReason = firstReason || r.reason || 'send_failed';
    }
  }
  if (iosTokens.length) {
    const r = await sendApns(iosTokens, { title, body, data, badge });
    if (r.sent) {
      sentAny = true;
      successCount += r.successCount || 0;
      failureCount += r.failureCount || 0;
      if (Array.isArray(r.invalidTokens)) invalidTokens.push(...r.invalidTokens);
    } else {
      firstReason = firstReason || r.reason || 'send_failed';
    }
  }
  if (!sentAny) return { sent: false, reason: firstReason || 'send_failed' };
  return { sent: true, successCount, failureCount, invalidTokens };
}

// FCM half of sendToStaff (unchanged behaviour — Android + any
// non-iOS token). Kept separate so the iOS/APNs split stays readable.
async function sendFcm(tokens, { title, body, data, badge } = {}) {
  const a = getApp();
  if (!a) return { sent: false, reason: initError || 'not_configured' };
  try {
    const res = await admin.messaging().sendEachForMulticast({
      tokens,
      notification: { title: title || 'Beauty & Me', body: body || '' },
      data: data || {},
      ...badgeOverrides(badge),
    });
    const invalidTokens = invalidTokensFrom(res, tokens);
    if (res.failureCount > 0) {
      console.log(`[push] FCM multicast: ${res.successCount} sent, ${res.failureCount} failed`);
    }
    return { sent: true, successCount: res.successCount, failureCount: res.failureCount, invalidTokens };
  } catch (err) {
    return sendFailure(err);
  }
}

/**
 * Silent badge-only update (fix-batch-32): sets the app icon badge to
 * `badge` without showing anything — used to CLEAR the badge (badge 0)
 * after the user has read all their notifications inside the app.
 * Data-only message: no `notification` field, so Android posts nothing
 * and the fb31 foreground listener shows no banner (it only shows one
 * when a title or body exists). iOS gets a background push
 * (apns-push-type: background + content-available) so the badge updates
 * even with the app closed. Same { sent, reason } shape as sendToStaff;
 * never throws.
 */
async function sendBadgeUpdate(tokens, badge) {
  const list = normalizeTokenList(tokens);
  if (!list.length) return { sent: false, reason: 'no_tokens' };
  const fcmTokens = list.filter((r) => r.platform !== 'ios').map((r) => r.token);
  const iosTokens = list.filter((r) => r.platform === 'ios').map((r) => r.token);
  let successCount = 0;
  let failureCount = 0;
  let sentAny = false;
  let firstReason = '';
  const invalidTokens = [];
  if (fcmTokens.length) {
    const r = await sendFcmBadge(fcmTokens, badge);
    if (r.sent) {
      sentAny = true;
      successCount += r.successCount || 0;
      failureCount += r.failureCount || 0;
      if (Array.isArray(r.invalidTokens)) invalidTokens.push(...r.invalidTokens);
    } else {
      firstReason = firstReason || r.reason || 'send_failed';
    }
  }
  if (iosTokens.length) {
    const r = await sendApns(iosTokens, { badge, background: true });
    if (r.sent) {
      sentAny = true;
      successCount += r.successCount || 0;
      failureCount += r.failureCount || 0;
      if (Array.isArray(r.invalidTokens)) invalidTokens.push(...r.invalidTokens);
    } else {
      firstReason = firstReason || r.reason || 'send_failed';
    }
  }
  if (!sentAny) return { sent: false, reason: firstReason || 'send_failed' };
  return { sent: true, successCount, failureCount, invalidTokens };
}

// FCM half of sendBadgeUpdate (unchanged behaviour).
async function sendFcmBadge(tokens, badge) {
  const a = getApp();
  if (!a) return { sent: false, reason: initError || 'not_configured' };
  const n = Math.max(0, Math.floor(Number(badge) || 0));
  try {
    const res = await admin.messaging().sendEachForMulticast({
      tokens,
      data: { type: 'badge_clear' },
      apns: { headers: { 'apns-push-type': 'background' }, payload: { aps: { 'content-available': 1, badge: n } } },
      android: { notification: { notificationCount: n } },
    });
    const invalidTokens = invalidTokensFrom(res, tokens);
    if (res.failureCount > 0) {
      console.log(`[push] FCM badge update: ${res.successCount} sent, ${res.failureCount} failed`);
    }
    return { sent: true, successCount: res.successCount, failureCount: res.failureCount, invalidTokens };
  } catch (err) {
    return sendFailure(err);
  }
}

module.exports = { isPushConfigured, pushStatus, apnsStatus, sendToStaff, sendBadgeUpdate };

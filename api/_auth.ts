import crypto from 'node:crypto';
import type { ApiRequest } from './_http.js';

export function isOwnerSession(req: ApiRequest): boolean {
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) {
    return false;
  }

  const cookies = String(req.headers.cookie ?? '');
  const match = cookies
    .split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith('owner_session='));

  if (!match) {
    return false;
  }

  const token = match.slice('owner_session='.length);
  const dotIndex = token.lastIndexOf('.');
  if (dotIndex === -1) {
    return false;
  }

  const payloadB64 = token.slice(0, dotIndex);
  const signature = token.slice(dotIndex + 1);
  const expected = crypto
    .createHmac('sha256', sessionSecret)
    .update(payloadB64)
    .digest('base64url');

  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (
    actualBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(actualBuffer, expectedBuffer)
  ) {
    return false;
  }

  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString());
    return payload?.role === 'owner' && payload?.exp > Date.now();
  } catch {
    return false;
  }
}

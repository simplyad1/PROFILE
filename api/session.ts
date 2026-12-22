import crypto from 'node:crypto';

export default function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) {
    return res.status(200).json({ authenticated: false });
  }

  const cookies = String(req.headers.cookie ?? '');
  const match = cookies
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith('owner_session='));

  if (!match) {
    return res.status(200).json({ authenticated: false });
  }

  const token = match.slice('owner_session='.length);
  const dotIndex = token.lastIndexOf('.');
  if (dotIndex === -1) {
    return res.status(200).json({ authenticated: false });
  }

  const payloadB64 = token.slice(0, dotIndex);
  const signature = token.slice(dotIndex + 1);

  const expected = crypto
    .createHmac('sha256', sessionSecret)
    .update(payloadB64)
    .digest('base64url');

  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(200).json({ authenticated: false });
  }

  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString());
    if (payload?.role === 'owner' && payload?.exp > Date.now()) {
      return res.status(200).json({ authenticated: true });
    }
  } catch {
    // fall through to unauthenticated
  }

  return res.status(200).json({ authenticated: false });
}

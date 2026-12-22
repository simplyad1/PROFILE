import crypto from 'node:crypto';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ownerPassword = process.env.OWNER_PASSWORD;
  const sessionSecret = process.env.SESSION_SECRET;

  if (!ownerPassword || !sessionSecret) {
    return res.status(500).json({ error: 'Auth not configured' });
  }

  let body: any = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }
  const password =
    body && typeof body === 'object' ? String(body.password ?? '') : '';

  const submitted = crypto.createHash('sha256').update(password).digest();
  const expected = crypto
    .createHash('sha256')
    .update(ownerPassword)
    .digest();

  if (!crypto.timingSafeEqual(submitted, expected)) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return res.status(401).json({ error: 'Incorrect password' });
  }

  const payload = JSON.stringify({
    role: 'owner',
    exp: Date.now() + 2 * 60 * 60 * 1000,
  });
  const payloadB64 = Buffer.from(payload).toString('base64url');
  const signature = crypto
    .createHmac('sha256', sessionSecret)
    .update(payloadB64)
    .digest('base64url');

  const secure =
    process.env.VERCEL === '1' || req.headers['x-forwarded-proto'] === 'https'
      ? '; Secure'
      : '';

  res.setHeader(
    'Set-Cookie',
    `owner_session=${payloadB64}.${signature}; HttpOnly; SameSite=Strict; Path=/; Max-Age=7200${secure}`,
  );
  return res.status(200).json({ authenticated: true });
}

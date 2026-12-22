export default function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const secure =
    process.env.VERCEL === '1' || req.headers['x-forwarded-proto'] === 'https'
      ? '; Secure'
      : '';

  res.setHeader(
    'Set-Cookie',
    `owner_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure}`,
  );
  return res.status(200).json({ authenticated: false });
}

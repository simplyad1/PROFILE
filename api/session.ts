import { isOwnerSession } from './_auth';
import type { ApiRequest, ApiResponse } from './_http';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  return res.status(200).json({ authenticated: isOwnerSession(req) });
}

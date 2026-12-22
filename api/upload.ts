import { randomUUID } from 'node:crypto';
import { isOwnerSession } from './_auth.js';
import { errorMessage, getBodyRecord, type ApiRequest, type ApiResponse } from './_http.js';
import { getSupabase } from './_supabase.js';

const FILE_EXTENSIONS: Record<string, string> = {
  'image/avif': 'avif',
  'image/gif': 'gif',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/svg+xml': 'svg',
  'image/webp': 'webp',
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!isOwnerSession(req)) {
    return res.status(401).json({ error: 'Owner session required' });
  }

  const body = getBodyRecord(req.body);
  const base64 = body?.base64;
  const filename = body?.filename;
  const contentType = body?.contentType;
  if (
    typeof base64 !== 'string' ||
    typeof filename !== 'string' ||
    !filename.trim() ||
    typeof contentType !== 'string' ||
    !Object.prototype.hasOwnProperty.call(FILE_EXTENSIONS, contentType)
  ) {
    return res.status(400).json({ error: 'Invalid image upload data' });
  }

  const dataUrl = base64.match(/^data:([^;,]+);base64,([\s\S]+)$/);
  const encoded = dataUrl ? dataUrl[2] : base64;
  const resolvedContentType = dataUrl?.[1] ?? contentType;
  if (
    resolvedContentType !== contentType ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)
  ) {
    return res.status(400).json({ error: 'Invalid base64 image data' });
  }

  const file = Buffer.from(encoded, 'base64');
  if (file.length === 0) {
    return res.status(400).json({ error: 'Image file is empty' });
  }

  try {
    const extension = FILE_EXTENSIONS[contentType];
    const path = `${randomUUID()}.${extension}`;
    const supabase = getSupabase();
    const { error } = await supabase.storage
      .from('project-images')
      .upload(path, file, { contentType, upsert: false });
    if (error) throw error;

    const { data } = supabase.storage.from('project-images').getPublicUrl(path);
    return res.status(201).json({ publicUrl: data.publicUrl });
  } catch (error) {
    console.error('POST /api/upload failed:', errorMessage(error));
    return res.status(500).json({ error: 'Unable to upload image' });
  }
}

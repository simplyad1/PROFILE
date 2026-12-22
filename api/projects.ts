import { isOwnerSession } from './_auth.js';
import { errorDetails, getBodyRecord, type ApiRequest, type ApiResponse } from './_http.js';
import { getSupabase } from './_supabase.js';

const CATEGORIES = ['BUSINESS', 'WEB APP', 'GAMES'] as const;
const VISIBILITIES = ['public', 'client-only'] as const;
const MAX_PROJECT_IMAGES = 10;

type ProjectCategory = (typeof CATEGORIES)[number];
type Visibility = (typeof VISIBILITIES)[number];

interface ProjectInput {
  title: string;
  category: ProjectCategory;
  short_description: string;
  full_description: string;
  live_url: string;
  images: string[];
  tech_stack: string[];
  visibility: Visibility;
}

interface ProjectRow extends ProjectInput {
  id: string;
  created_at: string;
}

function parseProjectInput(body: Record<string, unknown>): ProjectInput | null {
  const {
    title,
    category,
    shortDescription,
    fullDescription,
    liveUrl,
    images,
    techStack,
    visibility,
  } = body;

  if (
    typeof title !== 'string' ||
    !title.trim() ||
    typeof category !== 'string' ||
    !CATEGORIES.includes(category as ProjectCategory) ||
    typeof shortDescription !== 'string' ||
    typeof fullDescription !== 'string' ||
    typeof liveUrl !== 'string' ||
    !liveUrl.trim() ||
    !Array.isArray(images) ||
    images.length > MAX_PROJECT_IMAGES ||
    !images.every((image) => typeof image === 'string' && image.trim()) ||
    (techStack !== undefined &&
      (!Array.isArray(techStack) ||
        !techStack.every((tag) => typeof tag === 'string'))) ||
    (visibility !== undefined &&
      (typeof visibility !== 'string' ||
        !VISIBILITIES.includes(visibility as Visibility)))
  ) {
    return null;
  }

  return {
    title: title.trim(),
    category: category as ProjectCategory,
    short_description: shortDescription,
    full_description: fullDescription,
    live_url: liveUrl.trim(),
    images: images.map((image) => image.trim()),
    tech_stack: (techStack as string[] | undefined) ?? [],
    visibility: (visibility as Visibility | undefined) ?? 'public',
  };
}

function toClientProject(row: ProjectRow) {
  const images = Array.isArray(row.images) ? row.images.slice(0, MAX_PROJECT_IMAGES) : [];
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    shortDescription: row.short_description,
    fullDescription: row.full_description,
    liveUrl: row.live_url,
    previewImage: images[0] ?? '',
    images,
    techStack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
    visibility: row.visibility ?? 'public',
    createdAt: Date.parse(row.created_at),
  };
}

function unauthorized(res: ApiResponse) {
  return res.status(401).json({ error: 'Owner session required' });
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method === 'GET') {
    try {
      const { data, error } = await getSupabase()
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return res.status(200).json((data as ProjectRow[]).map(toClientProject));
    } catch (error) {
      const details = errorDetails(error);
      console.error('GET /api/projects failed:', details);
      return res.status(500).json({ error: details.message });
    }
  }

  if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
    if (!isOwnerSession(req)) return unauthorized(res);

    const body = getBodyRecord(req.body);
    const input = body ? parseProjectInput(body) : null;
    if (!input) {
      return res.status(400).json({ error: 'Invalid project data' });
    }

    try {
      const supabase = getSupabase();
      if (req.method === 'POST') {
        const { data, error } = await supabase
          .from('projects')
          .insert(input)
          .select('*')
          .single();
        if (error) throw error;
        return res.status(201).json(toClientProject(data as ProjectRow));
      }

      const id = body?.id;
      if (typeof id !== 'string' || !id.trim()) {
        return res.status(400).json({ error: 'Project id is required' });
      }

      const { data, error } = await supabase
        .from('projects')
        .update(input)
        .eq('id', id)
        .select('*')
        .maybeSingle();
      if (error) throw error;
      if (!data) return res.status(404).json({ error: 'Project not found' });
      return res.status(200).json(toClientProject(data as ProjectRow));
    } catch (error) {
      const details = errorDetails(error);
      console.error(`"${req.method}" /api/projects failed:`, details);
      return res.status(500).json({ error: details.message });
    }
  }

  if (req.method === 'DELETE') {
    if (!isOwnerSession(req)) return unauthorized(res);

    const id = req.query?.id;
    if (typeof id !== 'string' || !id.trim()) {
      return res.status(400).json({ error: 'Project id is required' });
    }

    try {
      const { data, error } = await getSupabase()
        .from('projects')
        .delete()
        .eq('id', id)
        .select('id')
        .maybeSingle();
      if (error) throw error;
      if (!data) return res.status(404).json({ error: 'Project not found' });
      return res.status(200).json({ deleted: true });
    } catch (error) {
      const details = errorDetails(error);
      console.error('DELETE /api/projects failed:', details);
      return res.status(500).json({ error: details.message });
    }
  }

  res.setHeader('Allow', 'GET, POST, PUT, PATCH, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}

import { useEffect, useState } from 'react';

export type ProjectCategory = 'BUSINESS' | 'WEB APP' | 'GAMES';

export const MAX_PROJECT_IMAGES = 10;

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  liveUrl: string;
  previewImage: string; // base64 data URL or remote URL
  images?: string[]; // up to MAX_PROJECT_IMAGES, first entry falls back to previewImage
  techStack: string[];
  visibility: 'public' | 'client-only';
  createdAt: number;
}

export interface ProjectInput {
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  liveUrl: string;
  images: string[];
  techStack: string[];
  visibility: 'public' | 'client-only';
}

export function getProjectImages(project: Project): string[] {
  const gallery = (project.images ?? []).filter(
    (src) => typeof src === 'string' && src.length > 0,
  );
  if (gallery.length > 0) {
    return gallery.slice(0, MAX_PROJECT_IMAGES);
  }
  return project.previewImage ? [project.previewImage] : [];
}

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== 'object') return false;
  const project = value as Record<string, unknown>;
  return (
    typeof project.id === 'string' &&
    typeof project.title === 'string' &&
    (project.category === 'BUSINESS' ||
      project.category === 'WEB APP' ||
      project.category === 'GAMES') &&
    typeof project.shortDescription === 'string' &&
    typeof project.fullDescription === 'string' &&
    typeof project.liveUrl === 'string' &&
    typeof project.previewImage === 'string' &&
    Array.isArray(project.images) &&
    project.images.every((image) => typeof image === 'string') &&
    Array.isArray(project.techStack) &&
    project.techStack.every((tag) => typeof tag === 'string') &&
    (project.visibility === 'public' || project.visibility === 'client-only') &&
    typeof project.createdAt === 'number'
  );
}

async function responseError(response: Response): Promise<Error> {
  const body: unknown = await response.json().catch(() => null);
  if (body && typeof body === 'object' && 'error' in body) {
    const message = (body as { error?: unknown }).error;
    if (typeof message === 'string') return new Error(message);
  }
  return new Error(`Request failed (${response.status})`);
}

async function requestProject(
  method: 'POST' | 'PUT',
  body: ProjectInput & { id?: string },
): Promise<Project> {
  const response = await fetch('/api/projects', {
    method,
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw await responseError(response);

  const project: unknown = await response.json();
  if (!isProject(project)) {
    throw new Error('The server returned an invalid project');
  }
  return project;
}

export async function fetchProjects(): Promise<Project[]> {
  const response = await fetch('/api/projects', { credentials: 'same-origin' });
  if (!response.ok) throw await responseError(response);

  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isProject)) {
    throw new Error('The server returned an invalid project list');
  }
  return data;
}

export function createProject(input: ProjectInput): Promise<Project> {
  return requestProject('POST', input);
}

export function updateProject(
  id: string,
  input: ProjectInput,
): Promise<Project> {
  return requestProject('PUT', { ...input, id });
}

export async function deleteProject(id: string): Promise<void> {
  const response = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
    credentials: 'same-origin',
  });
  if (!response.ok) throw await responseError(response);
}

export async function uploadProjectImage(
  base64: string,
  filename: string,
  contentType: string,
): Promise<string> {
  const response = await fetch('/api/upload', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ base64, filename, contentType }),
  });
  if (!response.ok) throw await responseError(response);

  const result: unknown = await response.json();
  if (
    !result ||
    typeof result !== 'object' ||
    !('publicUrl' in result) ||
    typeof result.publicUrl !== 'string'
  ) {
    throw new Error('The server returned an invalid image URL');
  }
  return result.publicUrl;
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    let active = true;
    fetchProjects()
      .then((loadedProjects) => {
        if (active) setProjects(loadedProjects);
      })
      .catch((error: unknown) => {
        if (active) console.error('Unable to load projects:', error);
      });

    return () => {
      active = false;
    };
  }, []);

  return { projects, setProjects };
}

export function generateClientPitch(project: Project): string {
  return [
    `Hey! Check out this site I built recently — "${project.title}": ${project.liveUrl}`,
    ``,
    `I design and build websites like this starting at just $80.`,
    `DM me on Instagram @ad1.web or order directly on Fiverr:`,
    `https://www.fiverr.com/vd1_0076/design-and-build-a-modern-responsive-website`,
  ].join('\n');
}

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

export function getProjectImages(project: Project): string[] {
  const gallery = (project.images ?? []).filter(
    (src) => typeof src === 'string' && src.length > 0,
  );
  if (gallery.length > 0) {
    return gallery.slice(0, MAX_PROJECT_IMAGES);
  }
  return project.previewImage ? [project.previewImage] : [];
}

function normalizeImages(images: string[], previewImage: string): string[] {
  const cleaned = images
    .map((src) => src.trim())
    .filter((src) => src.length > 0)
    .slice(0, MAX_PROJECT_IMAGES);

  if (cleaned.length > 0) {
    return cleaned;
  }
  return previewImage ? [previewImage] : [];
}

const STORAGE_KEY = 'adi-portfolio-projects';

export function loadProjects(): Project[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveProjects(projects: Project[]) {
  const normalized = projects.map((p) => ({
    ...p,
    images: normalizeImages(p.images ?? [], p.previewImage),
  }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(() => loadProjects());

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  return { projects, setProjects };
}

export function generateClientPitch(project: Project): string {
  return [
    `Hey! Check out this site I built recently — "${project.title}": ${project.liveUrl}`,
    ``,
    `I design and build websites like this starting at just $80.`,
    `DM me on Instagram @ad1.dev or order directly on Fiverr:`,
    `https://www.fiverr.com/vd1_0076/design-and-build-a-modern-responsive-website`,
  ].join('\n');
}

import { useEffect, useState } from 'react';

export type ProjectCategory = 'BUSINESS' | 'WEB APP' | 'GAMES';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  liveUrl: string;
  previewImage: string; // base64 data URL or remote URL
  techStack: string[];
  visibility: 'public' | 'client-only';
  createdAt: number;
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
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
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
    `DM me on Instagram @simply.ad1 or order directly on Fiverr:`,
    `https://www.fiverr.com/vd1_0076/design-and-build-a-modern-responsive-website`,
  ].join('\n');
}

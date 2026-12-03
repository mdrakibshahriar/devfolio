export interface Project {
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  image: string;
  screenshots: Array<{
    src: string;
    alt: string;
  }>;
  tech: string[];
  frontend: string[];
  backend: string[];
  liveUrl?: string;
  githubUrlFrontend?: string;
  githubUrlBackend?: string;
  status: "Live" | "In development" | "Testing" | "Completed";
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Repo {
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  updatedAt: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  description: string;
}

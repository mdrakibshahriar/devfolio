import type { Repo } from '../types';

interface GitHubRepoResponse {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}

export async function fetchRepos(username: string): Promise<Repo[]> {
  if (!username) return [];

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      {
        headers: { Accept: 'application/vnd.github+json' },
      },
    );

    if (!response.ok) return [];

    const repos = (await response.json()) as GitHubRepoResponse[];
    return repos
      .filter((repo) => !repo.fork && repo.language?.toLowerCase() !== 'php')
      .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        htmlUrl: repo.html_url,
        language: repo.language,
        stars: repo.stargazers_count,
        updatedAt: repo.updated_at,
      }));
  } catch {
    return [];
  }
}

export const GITHUB_USER = 'me-sayanghosh';
export const OSS_REPOS = ['PrepDost', 'CodeReviewer', 'Hoopit', 'DropTalk'];

export interface Repo {
  name: string;
  url: string;
  stars: number;
  forks: number;
}

export async function fetchOssRepos(): Promise<Repo[]> {
  const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'PortfolioBot/1.0' },
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  const repos: { name: string; html_url: string; stargazers_count: number; forks_count: number }[] = await res.json();

  return OSS_REPOS.flatMap((name) => {
    const repo = repos.find((r) => r.name === name);
    return repo
      ? [{ name, url: repo.html_url, stars: repo.stargazers_count, forks: repo.forks_count }]
      : [];
  });
}

import { portfolioData, type GithubSnapshot } from "@/data/portfolio-data"

interface GitHubUserResponse {
  public_repos?: number
  html_url?: string
}

interface GitHubRepoResponse {
  fork?: boolean
  archived?: boolean
  language?: string | null
  pushed_at?: string | null
}

function formatMonthYear(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) {
    return portfolioData.githubFallback.latestPushLabel
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)
}

export async function getGithubSnapshot(): Promise<GithubSnapshot> {
  const fallback = portfolioData.githubFallback
  const username = fallback.username

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 4000)

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "kosi-portfolio-next",
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
    ])

    if (!userRes.ok || !reposRes.ok) {
      return fallback
    }

    const user = (await userRes.json()) as GitHubUserResponse
    const repos = (await reposRes.json()) as GitHubRepoResponse[]

    if (!Array.isArray(repos)) {
      return fallback
    }

    const languageCounts = new Map<string, number>()
    let latestPushIso = fallback.latestPushIso

    for (const repo of repos) {
      if (repo.fork || repo.archived) continue
      if (repo.language) {
        languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1)
      }
      if (repo.pushed_at && repo.pushed_at > latestPushIso) {
        latestPushIso = repo.pushed_at
      }
    }

    const rankedLanguages = [...languageCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([lang]) => lang)

    // Ensure Rust (present in kinesis-rehab) & PostgreSQL remain reflected alongside primary GitHub repo languages
    const mergedLanguages = Array.from(
      new Set([...rankedLanguages.slice(0, 3), "Rust", "PostgreSQL"])
    ).slice(0, 5)

    return {
      username,
      profileUrl: user.html_url ?? fallback.profileUrl,
      publicRepos: typeof user.public_repos === "number" ? user.public_repos : fallback.publicRepos,
      topLanguages: mergedLanguages.length > 0 ? mergedLanguages : fallback.topLanguages,
      latestPushIso,
      latestPushLabel: formatMonthYear(latestPushIso),
      liveDeploymentsCount: portfolioData.projects.filter((p) => Boolean(p.liveUrl)).length,
      isLive: true,
    }
  } catch {
    return fallback
  } finally {
    clearTimeout(timeoutId)
  }
}

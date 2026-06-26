interface GitHubRepo {
  language: string | null
  stargazers_count: number
}

interface GitHubUser {
  public_repos: number
  followers: number
  following: number
}

interface Stats {
  totalRepos: number
  totalStars: number
  followers: number
  following: number
  languages: { name: string, count: number }[]
}

export default defineEventHandler(async (): Promise<Stats> => {
  const config = useRuntimeConfig()

  const headers = {
    Authorization: `Bearer ${config.githubToken}`,
    Accept: 'application/vnd.github.v3+json',
  }

  const [repos, user] = await Promise.all([
    $fetch<GitHubRepo[]>(`https://api.github.com/users/${config.githubUsername}/repos`, {
      headers,
      query: { per_page: 100 },
    }),
    $fetch<GitHubUser>(`https://api.github.com/users/${config.githubUsername}`, { headers }),
  ])

  const languages: Record<string, number> = {}
  for (const repo of repos) {
    if (repo.language != null) {
      languages[repo.language] = ((languages[repo.language]) ?? 0) + 1
    }
  }

  const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0)

  return {
    totalRepos: user.public_repos,
    totalStars,
    followers: user.followers,
    following: user.following,
    languages: Object.entries(languages)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count })),
  }
})

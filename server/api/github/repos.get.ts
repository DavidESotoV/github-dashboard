interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string
  html_url: string
  homepage: string
  language: string
  stargazers_count: number
  forks_count: number
  updated_at: string
  topics: string[]
  visibility: string
}

export default defineEventHandler(async (): Promise<GitHubRepo[]> => {
  const config = useRuntimeConfig()

  return await $fetch<GitHubRepo[]>(`https://api.github.com/users/${config.githubUsername}/repos`, {
    headers: {
      Authorization: `Bearer ${config.githubToken}`,
      Accept: 'application/vnd.github.v3+json',
    },
    query: {
      sort: 'updated',
      per_page: 20,
    },
  })
})

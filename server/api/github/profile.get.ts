interface GitHubUser {
  login: string
  name: string
  bio: string
  avatar_url: string
  html_url: string
  public_repos: number
  followers: number
  following: number
  location: string
  blog: string
  company: string
  created_at: string
}

export default defineEventHandler(async (): Promise<GitHubUser> => {
  const config = useRuntimeConfig()

  return await $fetch<GitHubUser>(`https://api.github.com/users/${config.githubUsername}`, {
    headers: {
      Authorization: `Bearer ${config.githubToken}`,
      Accept: 'application/vnd.github.v3+json',
    },
  })
})

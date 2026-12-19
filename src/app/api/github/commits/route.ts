import { NextResponse } from 'next/server'

const GITHUB_USERNAME = 'thomasveit89'
// One card per repo: the most recently pushed public repos, newest first.
const MAX_REPOS = 6
// How long the repo list and each repo's latest commits stay cached.
// Each refresh costs 1 + MAX_REPOS requests.
const REVALIDATE_SECONDS = 600

// Optional. Unauthenticated requests are limited to 60 per hour per IP,
// which can be tight on shared hosting IPs.
const GITHUB_HEADERS: HeadersInit = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
}

export type CommitData = {
  sha: string
  message: string
  repo: string
  repoShort: string
  repoUrl: string
  date: string
}

type Repo = {
  name: string
  full_name: string
  html_url: string
  fork: boolean
  archived: boolean
  private: boolean
  default_branch: string
}

type RepoCommit = {
  sha: string
  commit: {
    message: string
    author: { date: string } | null
    committer: { date: string } | null
  }
}

async function fetchLatestCommit(repo: Repo): Promise<CommitData | null> {
  try {
    // The repos endpoint does not list the commits themselves, so ask for a
    // few from the default branch and skip merge commits.
    const res = await fetch(
      `https://api.github.com/repos/${repo.full_name}/commits?sha=${encodeURIComponent(repo.default_branch)}&per_page=5`,
      { next: { revalidate: REVALIDATE_SECONDS }, headers: GITHUB_HEADERS }
    )
    if (!res.ok) return null

    const commits: RepoCommit[] = await res.json()
    for (const c of commits) {
      const message = c.commit.message.split('\n')[0]
      if (message.startsWith('Merge')) continue
      const date = c.commit.committer?.date ?? c.commit.author?.date
      if (!date) continue
      return {
        sha: c.sha.slice(0, 7),
        message,
        repo: repo.full_name,
        repoShort: repo.name,
        repoUrl: repo.html_url,
        date,
      }
    }
    return null
  } catch {
    return null
  }
}

export async function GET() {
  try {
    // The public events feed was used before, but it only covers recent
    // activity and one busy repo can fill it, so the other repos never
    // showed up. The repo list sorted by last push covers all of them.
    const reposRes = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=pushed&direction=desc&per_page=30`,
      { next: { revalidate: REVALIDATE_SECONDS }, headers: GITHUB_HEADERS }
    )

    if (!reposRes.ok) {
      return NextResponse.json({ commits: [] })
    }

    const repos: Repo[] = await reposRes.json()
    const candidates = repos
      .filter((r) => !r.fork && !r.archived && !r.private)
      .slice(0, MAX_REPOS)

    const results = await Promise.all(candidates.map(fetchLatestCommit))
    const commits = results
      .filter((c): c is CommitData => c !== null)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    return NextResponse.json({ commits })
  } catch {
    return NextResponse.json({ commits: [] })
  }
}

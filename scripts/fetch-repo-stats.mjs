// 构建期抓取项目统计，产出 src/data/repo-stats.json
// 用途：页面运行时不再请求 api.github.com，避免访客网络/配额导致项目区空白
// 用法：node scripts/fetch-repo-stats.mjs（可选 GITHUB_TOKEN 提升配额，CI 中建议设置）
import { readFileSync, writeFileSync } from 'node:fs'

const USERNAME = readFileSync('src/data/projects.ts', 'utf8').match(/GITHUB_USERNAME\s*=\s*'([^']+)'/)?.[1]
if (!USERNAME) throw new Error('未能从 src/data/projects.ts 解析 GITHUB_USERNAME')

const repos = [...readFileSync('src/data/projects.ts', 'utf8').matchAll(/repo:\s*'([^']+)'/g)].map(match => match[1])
if (!repos.length) throw new Error('未找到任何 repo')

const headers = { Accept: 'application/vnd.github+json' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function get(path) {
  const response = await fetch(`https://api.github.com${path}`, { headers })
  if (!response.ok) throw new Error(`${path} → ${response.status} ${response.statusText}`)
  return response.json()
}

const toShares = bytes => {
  const total = Object.values(bytes).reduce((sum, value) => sum + value, 0)
  if (!total) return []
  return Object.entries(bytes)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([name, value]) => ({ name, percentage: Math.round((value / total) * 100) }))
    .filter(language => language.percentage > 0)
}

// 只接受 http(s)，避免快照里出现 javascript: 之类可执行协议
const safeHomepage = raw => {
  if (!raw) return null
  try {
    const url = new URL(raw)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null
  } catch {
    return null
  }
}

const byName = new Map((await get(`/users/${USERNAME}/repos?per_page=100&sort=updated`)).map(repo => [repo.name, repo]))

const snapshot = {}
for (const name of repos) {
  const repo = byName.get(name)
  if (!repo) {
    console.warn(`跳过不存在的仓库：${name}`)
    continue
  }
  snapshot[name] = {
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    updatedAt: repo.updated_at,
    homepage: safeHomepage(repo.homepage),
    languages: toShares(await get(`/repos/${USERNAME}/${name}/languages`))
  }
}

const payload = { generatedAt: new Date().toISOString(), repos: snapshot }
writeFileSync('src/data/repo-stats.json', `${JSON.stringify(payload, null, 2)}\n`)
console.log(`已写入 src/data/repo-stats.json（${Object.keys(snapshot).length} 个仓库）`)

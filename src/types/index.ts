export interface LanguageShare {
  name: string
  percentage: number
}

/** 项目的 GitHub 实时数据，展示层按仓库名索引 */
export interface RepoStats {
  stars: number
  forks: number
  updatedAt: string
  homepage: string | null
  languages: LanguageShare[]
}

export type RepoStatsMap = Record<string, RepoStats>

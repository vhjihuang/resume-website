/**
 * 简历网站展示的项目清单。
 * 文案放在 locales 的 projects.items 里，这里只保留仓库名和无需翻译的技术标签。
 */
export interface FeaturedProject {
  /** GitHub 仓库名 */
  repo: string
  /** 对应 locales 中 projects.items 下的 key */
  key: string
  tags: string[]
}

export const GITHUB_USERNAME = 'vhjihuang'

export const featuredProjects: FeaturedProject[] = [
  { repo: 'smart--sheet-mate', key: 'smartSheetMate', tags: ['Electron', 'React', 'TypeScript', 'ExcelJS'] },
  { repo: 'english-learning-app', key: 'englishLearning', tags: ['TypeScript', 'Node.js', 'Zod'] },
  { repo: 'mingzi-li', key: 'mingziLi', tags: ['React', 'Express', 'GLM'] },
  { repo: 'freemonitor-app', key: 'freeMonitor', tags: ['Next.js', 'NestJS', 'Turborepo'] },
  { repo: 'web-video-skill', key: 'webVideoSkill', tags: ['Agent Skill', 'Vite', 'React'] },
  { repo: 'enterprise-data-hub', key: 'enterpriseDataHub', tags: ['Vue 3', 'TypeScript', 'Pinia'] }
]

export const getRepoUrl = (repo: string) => `https://github.com/${GITHUB_USERNAME}/${repo}`

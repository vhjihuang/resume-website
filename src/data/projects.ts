/**
 * 简历网站展示的项目清单。
 * 文案放在 locales 的 projects.items 里，这里只保留仓库名和无需翻译的技术标签。
 */
export interface ProjectLink {
  /** 对应 locales 中的按钮文案 key */
  labelKey: string
  url: string
}

export interface FeaturedProject {
  /** GitHub 仓库名（私有仓库或不公开源码的项目可省略） */
  repo?: string
  /** 对应 locales 中 projects.items 下的 key */
  key: string
  tags: string[]
  /** 主打项目：占整行，并展开问题 / 约束 / 判断 / 结果四栏 */
  featured?: boolean
  /** 自定义底部补充说明（如只读演示账号） */
  metaKey?: string
  /** 自定义外链列表（如在线访问、后台演示、API 文档） */
  links?: ProjectLink[]
}

export const GITHUB_USERNAME = 'vhjihuang'

export const featuredProjects: FeaturedProject[] = [
  {
    key: 'threeRCms',
    tags: ['Next.js 16', 'Hono / oRPC', 'Drizzle', 'PostgreSQL'],
    featured: true,
    metaKey: 'projects.items.threeRCms.meta',
    links: [
      { labelKey: 'actions.viewSite', url: 'https://3r.vhjihuang.com' },
      { labelKey: 'actions.viewAdmin', url: 'https://3r.vhjihuang.com/admin/auth/login' },
      { labelKey: 'actions.viewApi', url: 'https://3r-api.vhjihuang.com/api-reference' }
    ]
  },
  { repo: 'smart-sheet-mate', key: 'smartSheetMate', tags: ['Electron', 'React', 'TypeScript', 'Agent'], featured: true },
  { repo: 'mingzi-li', key: 'mingziLi', tags: ['React', 'Express', 'GLM'] },
  { repo: 'freemonitor-app', key: 'freeMonitor', tags: ['Next.js', 'Hono', 'Drizzle', 'Socket.IO'] },
  { repo: 'english-learning-app', key: 'englishLearning', tags: ['TypeScript', 'Node.js', 'Zod'] },
  { repo: 'web-video-skill', key: 'webVideoSkill', tags: ['Agent Skill', 'Vite', 'React'] }
]

export const getRepoUrl = (repo: string) => `https://github.com/${GITHUB_USERNAME}/${repo}`

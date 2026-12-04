import { test, expect } from '@playwright/test'

const GITHUB_PROFILE = 'https://github.com/vhjihuang'
const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/vhjihuang'

// 数据源里应当出现的仓库，作为独立于实现的黄金值
const EXPECTED_REPOS = ['smart--sheet-mate', 'english-learning-app', 'freemonitor-app']

test.describe('首屏与导航', () => {
  test('首屏渲染姓名与角色', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Haojie Huang')
    await expect(page.getByText('Frontend Engineer', { exact: true }).first()).toBeVisible()
  })

  test('页面上不存在占位链接', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('a[href="#"], a[href=""], a[href^="javascript:"]')).toHaveCount(0)
  })

  test('社交链接都是可用的绝对地址', async ({ page }) => {
    await page.goto('/')

    const links = page.locator('#top a[target="_blank"]')
    await expect(links).toHaveCount(4)

    for (const href of await links.evaluateAll(nodes => nodes.map(node => node.getAttribute('href')))) {
      expect(href).toMatch(/^https:\/\/[\w.-]+\/./)
    }

    await expect(page.locator(`#top a[href="${GITHUB_PROFILE}"]`)).toHaveCount(1)
    await expect(page.locator(`#top a[href="${LINKEDIN_PROFILE}"]`)).toHaveCount(1)
  })

  test('顶部导航可以跳转到对应区块', async ({ page }) => {
    await page.goto('/')

    const nav = page.getByRole('navigation', { name: 'Main' })
    await nav.getByRole('link', { name: 'Projects' }).click()

    await expect(page.locator('#projects')).toBeInViewport()
    await expect(page).toHaveURL(/#projects$/)
  })

  test('首屏项目索引的每个锚点都能定位到对应卡片', async ({ page }) => {
    await page.goto('/')

    const hrefs = await page
      .locator('#top aside ol a')
      .evaluateAll(nodes => nodes.map(node => node.getAttribute('href') ?? ''))

    expect(hrefs.length).toBeGreaterThan(0)

    for (const href of hrefs) {
      expect(href, '索引锚点必须指向具体卡片而不是项目区顶部').toMatch(/^#project-/)
      await expect(page.locator(href)).toHaveCount(1)
    }
  })
})

test.describe('主题与语言', () => {
  test('主题切换生效并在刷新后保持', async ({ page }) => {
    await page.goto('/')

    const html = page.locator('html')
    await expect(html).not.toHaveClass(/dark/)

    await page.getByRole('button', { name: 'Switch theme' }).click()
    await expect(html).toHaveClass(/dark/)

    await page.reload()
    await expect(html).toHaveClass(/dark/)
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark')
  })

  test('语言切换改文案、改 lang 属性并在刷新后保持', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: '切换为中文' }).click()

    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('黄豪杰')
    await expect(page.getByRole('link', { name: '项目' }).first()).toBeVisible()

    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('黄豪杰')
  })
})

test.describe('项目区', () => {
  test('精选项目全部渲染且仓库链接正确', async ({ page }) => {
    await page.goto('/')

    const cards = page.locator('#projects article')
    await expect(async () => {
      expect(await cards.count()).toBeGreaterThanOrEqual(EXPECTED_REPOS.length)
    }).toPass({ timeout: 30_000 })

    for (const repo of EXPECTED_REPOS) {
      await expect(page.locator(`#projects a[href="${GITHUB_PROFILE}/${repo}"]`).first()).toBeVisible()
    }

    const titles = await cards.locator('h3').allInnerTexts()
    expect(titles.every(title => title.trim().length > 0)).toBe(true)

    const summaries = await cards.locator('p').allInnerTexts()
    expect(summaries.every(summary => summary.trim().length > 20)).toBe(true)
  })

  test('统计来自构建期快照，运行时零外网请求', async ({ page }) => {
    const external: string[] = []
    page.on('request', request => {
      const url = request.url()
      if (/^https?:\/\//.test(url) && !url.includes('localhost:') && !url.includes('127.0.0.1:')) external.push(url)
    })
    // 即使 GitHub API 不可达，页面也不能依赖它
    await page.route('https://api.github.com/**', route => route.abort())

    await page.goto('/')

    await expect(page.locator('#projects article').first()).toBeVisible()
    // 语言占比来自构建期快照：API 被拦截时仍必须渲染出来
    await expect(page.locator('#projects article').first().getByText(/TypeScript \d+%/)).toBeVisible()
    expect(external, `运行时发起了外网请求：\n${external.join('\n')}`).toEqual([])
  })
})

test.describe('静态资源', () => {
  test('简历文件可下载', async ({ page }) => {
    await page.goto('/')

    const link = page.locator('#about-me a[download="resume.pdf"]')
    await expect(link).toHaveAttribute('href', /resume\.pdf$/)

    const response = await page.request.get('/resume.pdf')
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('pdf')
  })
})

test.describe('移动端', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('菜单可以开合，点击条目后关闭并跳转', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Open menu' }).click()
    const menuLink = page.locator('header a[href="#skills"]').last()
    await expect(menuLink).toBeVisible()

    await menuLink.click()
    await expect(page.locator('#skills')).toBeInViewport()
    await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
  })
})

test('页面加载过程中没有脚本错误', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  expect(errors).toEqual([])
})

test('首屏打字机不会撑高容器、不产生布局位移', async ({ page }) => {
  await page.addInitScript(() => {
    ;(window as unknown as { __cls: number }).__cls = 0
    new PerformanceObserver(list => {
      for (const entry of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
        if (!entry.hadRecentInput) (window as unknown as { __cls: number }).__cls += entry.value
      }
    }).observe({ type: 'layout-shift', buffered: true })
  })

  await page.goto('/')
  const tagline = page.locator('p', { has: page.locator('.cursor') })
  const mailto = page.locator('a[href^="mailto:"]').first()
  await expect(tagline).toBeVisible()

  await page.waitForTimeout(200)
  const early = { height: (await tagline.boundingBox())!.height, ctaY: (await mailto.boundingBox())!.y }

  // 打字结束：动画文本长度 = 屏幕阅读器文案长度 + 光标
  await page.waitForFunction(
    () => {
      const cursor = document.querySelector('.cursor')
      const full = cursor?.closest('p')?.querySelector('.sr-only')?.textContent?.trim() ?? ''
      return !!cursor?.parentElement && cursor.parentElement.textContent!.trim().length === full.length + 1
    },
    null,
    { timeout: 25_000 }
  )

  const settled = { height: (await tagline.boundingBox())!.height, ctaY: (await mailto.boundingBox())!.y }

  // 修复前实测：高度 36→72、CTA 下移 18px、CLS 0.33
  expect(settled.height).toBe(early.height)
  expect(settled.ctaY).toBeCloseTo(early.ctaY, 0)

  // 打字时字形在固定盒子内重排会记入极小位移，撑行则会远超此阈值
  const cls: number = await page.evaluate(() => (window as unknown as { __cls: number }).__cls)
  expect(cls, `首屏累计布局位移 ${cls}`).toBeLessThan(0.05)
})


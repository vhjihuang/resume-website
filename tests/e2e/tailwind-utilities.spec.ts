import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'

/**
 * tailwind.config.js 里的 spacing / borderRadius 是替换而非 extend，
 * 刻度外的类（如 mt-5、space-y-5、gap-7）不会报错，只会静默不生成。
 * 这条用例拿构建产物做判据：模板里出现的类必须真的存在于 CSS 里。
 */

const SOURCE_FILES = [
  ...readdirSync('src/components')
    .filter(name => name.endsWith('.vue'))
    .map(name => join('src/components', name)),
  'src/App.vue',
  'index.html'
]

// Tailwind 不生成规则的纯标记类，以及组件内自定义样式类由 localClasses 兜住
const MARKERS = new Set(['group', 'peer', 'dark'])

const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// 产物在选择器里会把 : . / [ ] # 转义、把逗号写成 \2c，去掉这些转义后再比对
const normalizeCss = (css: string) => css.replace(/\\2c\s?/g, ',').replace(/\\/g, '')

// {{ isScrolled ? 'a b' : 'c' }} 这类插值只保留其中写死的字面量
const expandInterpolation = (value: string) =>
  value.replace(/\{\{([\s\S]*?)\}\}/g, (_, expression: string) =>
    (expression.match(/'[^']*'|`[^`]*`/g) ?? []).map(literal => literal.slice(1, -1)).join(' ')
  )

const collectFromSource = () => {
  const tokens = new Map<string, string[]>()
  const localClasses = new Set<string>()

  for (const file of SOURCE_FILES) {
    if (!SOURCE_FILES.includes(file)) continue
    let source: string
    try {
      source = readFileSync(file, 'utf8')
    } catch {
      continue
    }

    for (const style of source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
      for (const match of style[1].matchAll(/\.(-?[a-zA-Z][\w-]*)/g)) localClasses.add(match[1])
    }

    for (const attribute of source.matchAll(/(?<![:\w-])class="([^"]*)"/g)) {
      for (const token of expandInterpolation(attribute[1]).split(/\s+/)) {
        if (!token || MARKERS.has(token)) continue
        if (/["'`{}?|$<>=;]/.test(token)) continue
        if (!/^[a-z0-9-]/.test(token)) continue
        const owners = tokens.get(token) ?? []
        if (!owners.includes(file)) owners.push(file)
        tokens.set(token, owners)
      }
    }
  }

  return { tokens, localClasses }
}

test('模板里用到的 Tailwind 类在构建产物中都存在', async ({ page }) => {
  const { tokens, localClasses } = collectFromSource()
  expect(tokens.size).toBeGreaterThan(100)

  await page.goto('/')
  const href = await page.locator('link[rel="stylesheet"]').first().getAttribute('href')
  expect(href).toBeTruthy()
  const css = normalizeCss(await (await page.request.get(href!)).text())

  const missing = [...tokens.entries()]
    .filter(([token]) => !localClasses.has(token))
    .filter(([token]) => !new RegExp(`\\.${escapeRegex(token)}(?=[{,:\\s>])`).test(css))
    .map(([token, files]) => `${token}  ← ${files.join(', ')}`)

  expect(missing, `以下类未被生成（刻度外或拼写错误）：\n${missing.join('\n')}`).toEqual([])
})

const channelsOf = async (target: Locator, property: string) => {
  const value: string = await target.evaluate(
    (element, prop) => getComputedStyle(element).getPropertyValue(prop),
    property
  )
  const [r, g, b] = (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number)
  return { value, r, g, b }
}

// 全站统一暖灰：R ≥ G ≥ B。任何一处回到冷色（如 slate 的 R < G < B）都会红
const expectWarm = async (label: string, target: Locator, property: string) => {
  const { value, r, g, b } = await channelsOf(target, property)
  expect(r, `${label} 应为暖色，实际 ${value}`).toBeGreaterThanOrEqual(g)
  expect(g, `${label} 应为暖色，实际 ${value}`).toBeGreaterThanOrEqual(b)
}

test.describe('色温统一为暖灰', () => {
  const targets = async (page: Page) => [
    ['body 文字', page.locator('body'), 'color'],
    ['body 背景', page.locator('body'), 'background-color'],
    ['header 背景', page.locator('header'), 'background-color'],
    ['区块背景', page.locator('#about-me'), 'background-color'],
    ['卡片背景', page.locator('#projects article').first(), 'background-color'],
  ] as const

  test('亮色主题', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#projects article').first()).toBeVisible({ timeout: 30_000 })

    for (const [label, target, property] of await targets(page)) {
      await expectWarm(label, target, property)
    }
  })

  test('深色主题', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('theme', 'dark'))
    await page.goto('/')
    await expect(page.locator('html')).toHaveClass(/dark/)
    await expect(page.locator('#projects article').first()).toBeVisible({ timeout: 30_000 })

    for (const [label, target, property] of await targets(page)) {
      await expectWarm(label, target, property)
    }
  })
})

/**
 * 色相正确不等于能看清：首屏主按钮曾同时带 bg-inverse-surface 与 dark:text-ink，
 * 深色下前后景算出同一个颜色，文字实际不可见，而上面的色温断言照样通过。
 * 这条用例按 WCAG AA 校验前景与背景的对比度。
 */
const parseColor = (value: string) => {
  const [r, g, b, a = 1] = (value.match(/[\d.]+/g) ?? []).map(Number)
  return { r, g, b, a }
}

/** 元素自身背景透明时向上找，直到拿到不透明的背景色 */
const effectiveBackground = (target: Locator) =>
  target.evaluate((element) => {
    let node: Element | null = element
    while (node) {
      const value = getComputedStyle(node).backgroundColor
      const parts = value.match(/[\d.]+/g) ?? []
      const alpha = parts.length === 4 ? Number(parts[3]) : 1
      if (parts.length >= 3 && alpha > 0.95) return value
      node = node.parentElement
    }
    return 'rgb(255, 255, 255)'
  })

const relativeLuminance = ({ r, g, b }: { r: number; g: number; b: number }) => {
  const toLinear = (channel: number) => {
    const ratio = channel / 255
    return ratio <= 0.03928 ? ratio / 12.92 : ((ratio + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
}

const contrastRatio = (foreground: string, background: string) => {
  const front = relativeLuminance(parseColor(foreground))
  const back = relativeLuminance(parseColor(background))
  const [lighter, darker] = front > back ? [front, back] : [back, front]
  return (lighter + 0.05) / (darker + 0.05)
}

const READABLE_TARGETS = [
  ['首屏主按钮', 'section#top a[href="#projects"]'],
  ['首屏简历按钮', 'section#top a[download="resume.pdf"]'],
  ['导航标识', 'a[href="#top"]'],
  ['项目标题', '#projects article h3'],
  // 以下是小字号标签与正文，曾因 text-ink/30~45 与 dark:text-ink-faint 低于 AA
  ['首屏角色标签', 'section#top p:first-of-type'],
  ['首屏事实值', 'section#top dd'],
  ['首屏事实标签', 'section#top dt'],
  ['索引面板标题', 'section#top aside > div > span:first-child'],
  ['索引计数', 'section#top aside > div > span:last-child'],
  ['索引序号', 'section#top aside ol li a > span:first-child'],
  ['区块编号', 'section#about-me span.font-mono'],
  ['技能描述', 'section#skills ul li p:last-child'],
  ['卡片正文', '#projects article p'],
  ['页脚元信息', 'footer p']
] as const

test.describe('前景与背景的对比度', () => {
  for (const scheme of ['亮色', '深色'] as const) {
    test(`${scheme}主题达到 WCAG AA`, async ({ page }) => {
      if (scheme === '深色') {
        await page.addInitScript(() => localStorage.setItem('theme', 'dark'))
      }
      await page.goto('/')
      await expect(page.locator('#projects article').first()).toBeVisible({ timeout: 30_000 })

      for (const [label, selector] of READABLE_TARGETS) {
        const target = page.locator(selector).first()
        const { color, fontSize, fontWeight } = await target.evaluate((element) => {
          const style = getComputedStyle(element)
          return {
            color: style.color,
            fontSize: Number.parseFloat(style.fontSize),
            fontWeight: Number(style.fontWeight)
          }
        })
        const background = await effectiveBackground(target)
        const ratio = contrastRatio(color, background)
        // 大字号（≥24px，或 ≥18.66px 且加粗）按 WCAG AA 允许 3:1，其余要求 4.5:1
        const isLarge = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700)
        expect(
          ratio,
          `${label} 对比度仅 ${ratio.toFixed(2)}:1（前景 ${color} / 背景 ${background}）`
        ).toBeGreaterThanOrEqual(isLarge ? 3 : 4.5)
      }
    })
  }
})

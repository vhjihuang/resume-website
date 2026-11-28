/**
 * 截图脚本：按指定视口宽度渲染页面并存图。
 *
 * 用法：
 *   node scripts/shot.mjs <url> <宽> <高> <输出.png> [--dark] [--full]
 *
 * 例：
 *   node scripts/shot.mjs http://localhost:5173 390 844 /tmp/mobile.png
 *   node scripts/shot.mjs http://localhost:5173 1440 900 /tmp/desktop-dark.png --dark --full
 *
 * 用系统 Chrome（与 playwright.config.ts 的 channel 保持一致），走真实 setViewportSize，
 * 因此不受 macOS 上 Chrome 窗口最小宽度 500px 的影响——`chrome --window-size=390` 会按 500 渲染再裁切。
 */
import { chromium } from '@playwright/test'

const [url, width, height, out] = process.argv.slice(2)
const flags = new Set(process.argv.slice(2).filter(arg => arg.startsWith('--')))

if (!url || !width || !height || !out) {
  console.error('用法: node scripts/shot.mjs <url> <宽> <高> <输出.png> [--dark] [--full]')
  process.exit(1)
}

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({
  viewport: { width: Number(width), height: Number(height) },
  colorScheme: flags.has('--dark') ? 'dark' : 'light',
  deviceScaleFactor: 2
})

await page.goto(url, { waitUntil: 'networkidle' })
// 等字体与首屏动画落定，避免截到打字机中途
await page.waitForTimeout(600)

const overflow = await page.evaluate(() => ({
  clientWidth: document.documentElement.clientWidth,
  scrollWidth: document.documentElement.scrollWidth
}))

await page.screenshot({ path: out, fullPage: flags.has('--full') })
await browser.close()

console.log(`已保存 ${out}`)
console.log(`视口 ${overflow.clientWidth}px，内容宽 ${overflow.scrollWidth}px${overflow.scrollWidth > overflow.clientWidth ? '（存在横向溢出）' : ''}`)

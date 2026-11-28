# 个人简历网站

## 项目介绍

基于 **Vue 3 + TypeScript + Vite** 的个人简历网站，使用 **TailwindCSS** 构建样式，支持中英文切换与深色模式。

## 主要功能

- 首屏自我介绍与社交链接
- 关于我、技能、项目、联系方式
- 项目区块直接读取 GitHub 公开 API 展示星标、语言构成与更新时间（本地缓存 6 小时，接口不可用时仍展示项目内容）
- 中英文切换与深色模式，选择会持久化到本地
- 响应式布局，遵循 `prefers-reduced-motion`

## 技术栈

- **前端框架**：Vue 3（`<script setup>` + TypeScript）
- **构建工具**：Vite
- **样式**：TailwindCSS
- **国际化**：vue-i18n

## 安装与开发

```sh
pnpm install
pnpm run dev
```

开发服务器默认运行在 `http://localhost:5173`。

## 质量检查

```sh
pnpm run lint       # ESLint（flat config）
pnpm run typecheck  # vue-tsc 类型检查
pnpm run test:e2e   # Playwright：Tailwind 类是否真的生成、色温是否统一、首屏与交互回归
```

`test:e2e` 使用本机已安装的 Chrome（不下载 Playwright 自带浏览器），会自动完成构建并启动预览服务。

## 构建

```sh
pnpm run build      # 类型检查 + 生产构建，产物在 dist/
pnpm run build:gh   # GitHub Pages 子路径构建
```

## 部署

推送到 `main` 分支后由 GitHub Actions 自动构建并发布到 GitHub Pages。Vercel 直接读取 `vercel.json` 中的构建命令。

## 项目结构

```
resume-website/
├── src/
│   ├── api/                # GitHub API 请求
│   ├── assets/             # 图标等静态资源
│   ├── components/         # Vue 组件
│   ├── composables/        # 主题、语言、仓库数据等组合式函数
│   ├── data/               # 首页展示的项目清单
│   ├── locales/            # 中英文文案
│   ├── plugins/            # i18n 初始化
│   ├── types/              # TypeScript 类型定义
│   ├── App.vue
│   ├── main.ts
│   └── style.css
├── public/                 # favicon、简历 PDF 等
├── .github/                # GitHub Actions 配置
├── eslint.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 许可证

本项目基于 [MIT License](LICENSE) 开源。

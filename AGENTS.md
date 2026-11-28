# AGENTS.md

给在这个仓库里工作的 agent 的入口。项目概况、目录结构、部署方式见 [README.md](README.md)，不在这里复述。

## 改完必须跑

```
pnpm test:e2e
```

它跑真实 Chrome，覆盖 lint 与 typecheck 抓不到的两类问题：模板里的 Tailwind 类是否真的生成了，以及全站颜色是否仍是暖灰。只跑 lint 和 typecheck 不算通过。

## 会静默失效的地方

- 设计令牌定义在 `tailwind.config.js`，其中 `spacing` / `fontSize` / `borderRadius` 是**替换**语义。刻度外的类（`mt-5`、`gap-14`、`h-10`）不报错，只是不生成。
- 项目展示由三个地方共同决定：`src/data/projects.ts` 的 key、`src/locales/{en,zh}.json` 里的 `projects.items.<key>`、以及 `src/components/Projects.vue` 的渲染。加一个项目要同时改。
- 静态资源路径走 `import.meta.env.BASE_URL`，站点部署在 `/resume-website/` 子路径下。

## 并行会话

同一工作区可能同时有别的会话在改文件。动手前先 `git status --short`；出现 `M` 时用 `ls -lT <文件>` 看一眼修改时间，几分钟内被改过的文件先确认归属再动。

## 视觉验收

```
node scripts/shot.mjs <url> <宽> <高> <输出.png> [--dark] [--full]
```

它用系统 Chrome 和真实的 `setViewportSize` 渲染，按给定的视口宽度出图；命令末尾会打印视口宽度与内容宽度，用于判断横向溢出。

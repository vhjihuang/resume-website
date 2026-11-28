<script setup lang="ts">
import ProjectCard from '@/components/ProjectCard.vue'
import { featuredProjects } from '@/data/projects'
import repoStats from '@/data/repo-stats.json'
import { useMyI18n } from '@/composables/useMyI18n'
import type { RepoStatsMap } from '@/types'

const { t } = useMyI18n()
// 构建期快照，运行时零请求；更新数据执行 npm run stats:fetch
const stats = repoStats.repos as RepoStatsMap
</script>

<template>
  <section id="projects" class="scroll-mt-16 bg-surface-soft py-24">
    <div class="mx-auto max-w-container px-6 sm:px-8">
      <div class="flex items-center gap-4">
        <span class="font-mono text-xs tracking-[0.2em] text-ink-faint dark:text-ink-subtle">03</span>
        <span class="h-px w-12 bg-ink/20 dark:bg-surface/20" aria-hidden="true" />
      </div>

      <div class="mt-6 flex flex-wrap items-end justify-between gap-6">
        <h2 class="text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          {{ t('projects.title') }}
        </h2>
        <p class="max-w-md text-sm leading-relaxed text-ink-subtle dark:text-ink-faint">
          {{ t('projects.intro') }}
        </p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2">
        <ProjectCard
          v-for="project in featuredProjects"
          :key="project.repo"
          :project="project"
          :stats="stats[project.repo]"
        />
      </div>
    </div>
  </section>
</template>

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
  <section id="projects" class="scroll-mt-16 bg-surface-soft py-16 md:py-24">
    <div class="mx-auto max-w-container px-6 sm:px-8">
      <div class="flex items-center gap-4">
        <span class="font-mono text-label tracking-[0.2em] text-ink-subtle">03</span>
        <span class="h-px w-12 bg-ink/20" aria-hidden="true" />
      </div>

      <div class="mt-6 flex flex-wrap items-end justify-between gap-6">
        <h2 class="text-heading font-medium tracking-tight text-ink">
          {{ t('projects.title') }}
        </h2>
        <p class="max-w-md text-body leading-relaxed text-ink-subtle">
          {{ t('projects.intro') }}
        </p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2">
        <ProjectCard
          v-for="(project, index) in featuredProjects"
          :key="project.key"
          :no="String(index + 1).padStart(2, '0')"
          :project="project"
          :stats="project.repo ? stats[project.repo] : undefined"
        />
      </div>
    </div>
  </section>
</template>

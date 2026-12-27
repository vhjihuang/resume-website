<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { getRepoUrl, type FeaturedProject } from '@/data/projects'
import type { RepoStats } from '@/types'
import { useMyI18n } from '@/composables/useMyI18n'

const props = defineProps<{
  no: string
  project: FeaturedProject
  stats?: RepoStats
}>()

const { t, locale } = useMyI18n()

const title = computed(() => t(`projects.items.${props.project.key}.title`))
const summary = computed(() => t(`projects.items.${props.project.key}.summary`))
const repoUrl = computed(() => (props.project.repo ? getRepoUrl(props.project.repo) : null))
const extraLinks = computed(() => props.project.links ?? [])

const detailFields = computed(() => {
  if (!props.project.featured) return []
  return (['problem', 'constraints', 'judgment', 'outcome'] as const).map(key => ({
    key,
    label: t(`projects.detailLabels.${key}`),
    value: t(`projects.items.${props.project.key}.details.${key}`)
  }))
})

const languages = computed(() => props.stats?.languages ?? [])
const updatedAt = computed(() => {
  if (!props.stats) return ''
  return new Intl.DateTimeFormat(locale.value === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'short'
  }).format(new Date(props.stats.updatedAt))
})
</script>

<template>
  <article
    :id="`project-${project.key}`"
    class="flex h-full scroll-mt-16 flex-col rounded-lg border border-ink/10 bg-surface p-6 transition-colors hover:border-ink/25 dark:bg-ink/[0.03]"
    :class="project.featured ? 'md:col-span-2' : ''"
  >
    <div class="flex items-start justify-between gap-4">
      <h3 class="text-title font-medium tracking-tight text-ink">
        {{ title }}
      </h3>
      <span class="shrink-0 font-mono text-label tabular-nums text-ink-subtle">
        {{ no }}
      </span>
    </div>

    <p class="mt-3 text-body leading-relaxed text-ink-muted">
      {{ summary }}
    </p>

    <ul class="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-label uppercase tracking-wide text-ink-subtle">
      <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
    </ul>

    <dl
      v-if="detailFields.length"
      class="mt-4 grid gap-x-6 gap-y-4 border-t border-ink/10 pt-4 sm:grid-cols-2"
    >
      <div v-for="field in detailFields" :key="field.key">
        <dt class="font-mono text-label uppercase tracking-[0.18em] text-ink-subtle">
          {{ field.label }}
        </dt>
        <dd class="mt-1 text-note leading-relaxed text-ink-muted">
          {{ field.value }}
        </dd>
      </div>
    </dl>

    <div class="mt-auto">
      <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-label text-ink-subtle">
        <span v-if="project.metaKey">{{ t(project.metaKey) }}</span>
        <span v-if="languages.length">
          {{ languages.map(language => `${language.name} ${language.percentage}%`).join(' · ') }}
        </span>
        <span v-if="updatedAt">{{ t('projects.updated') }} {{ updatedAt }}</span>
      </div>

      <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/5 pt-4 text-body dark:border-ink/10">
        <a
          v-if="repoUrl"
          :href="repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-ink"
        >
          {{ t('actions.viewRepo') }}
          <AppIcon name="external" size="11" />
        </a>
        <a
          v-if="stats?.homepage"
          :href="stats.homepage"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-ink"
        >
          {{ t('actions.viewSite') }}
          <AppIcon name="external" size="11" />
        </a>
        <a
          v-for="link in extraLinks"
          :key="link.url"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-ink"
        >
          {{ t(link.labelKey) }}
          <AppIcon name="external" size="11" />
        </a>
      </div>
    </div>
  </article>
</template>

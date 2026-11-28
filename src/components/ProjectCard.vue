<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { getRepoUrl, type FeaturedProject } from '@/data/projects'
import type { RepoStats } from '@/types'
import { useMyI18n } from '@/composables/useMyI18n'

const props = defineProps<{
  project: FeaturedProject
  stats?: RepoStats
}>()

const { t, locale } = useMyI18n()

const title = computed(() => t(`projects.items.${props.project.key}.title`))
const summary = computed(() => t(`projects.items.${props.project.key}.summary`))
const repoUrl = computed(() => getRepoUrl(props.project.repo))

const languages = computed(() => props.stats?.languages ?? [])
const stars = computed(() => props.stats?.stars ?? 0)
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
    class="flex h-full flex-col rounded-lg border border-ink/10 bg-surface p-6 transition-colors hover:border-ink/25 dark:bg-ink/[0.03]"
  >
    <div class="flex items-start justify-between gap-4">
      <h3 class="text-lg font-medium tracking-tight text-ink">
        {{ title }}
      </h3>
      <a
        :href="repoUrl"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`${title} — ${t('actions.viewRepo')}`"
        class="shrink-0 text-ink-faint transition-colors hover:text-ink dark:text-ink-subtle"
      >
        <AppIcon name="github" size="17" />
      </a>
    </div>

    <p class="mt-3 text-sm leading-relaxed text-ink-muted dark:text-ink-faint">
      {{ summary }}
    </p>

    <ul class="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-label uppercase tracking-wide text-ink-subtle dark:text-ink-faint">
      <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
    </ul>

    <div class="mt-auto">
      <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-subtle dark:text-ink-faint">
        <span v-if="languages.length">
          {{ languages.map(language => `${language.name} ${language.percentage}%`).join(' · ') }}
        </span>
        <span v-if="stars > 0">{{ stars }} {{ t('projects.stars') }}</span>
        <span v-if="updatedAt">{{ t('projects.updated') }} {{ updatedAt }}</span>
      </div>

      <div class="mt-4 flex items-center gap-4 border-t border-ink/5 pt-4 text-sm dark:border-ink/10">
        <a
          :href="repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-ink dark:text-ink-faint"
        >
          {{ t('actions.viewRepo') }}
          <AppIcon name="external" size="11" />
        </a>
        <a
          v-if="stats?.homepage"
          :href="stats.homepage"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-ink dark:text-ink-faint"
        >
          {{ t('actions.viewSite') }}
          <AppIcon name="external" size="11" />
        </a>
      </div>
    </div>
  </article>
</template>

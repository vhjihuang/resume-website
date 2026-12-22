<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import type { IconName } from '@/assets/icons'
import { useMyI18n } from '@/composables/useMyI18n'
import { featuredProjects } from '@/data/projects'

const { t } = useMyI18n()
const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`

const facts = computed(() => [
  { label: t('hero.stackLabel'), value: t('hero.stackValue') },
  { label: t('hero.focusLabel'), value: t('hero.focusValue') },
  { label: t('hero.statusLabel'), value: t('hero.statusValue') }
])

// 首屏的项目索引板，序号与项目区顺序保持一致
const projectIndex = featuredProjects.map((project, i) => ({
  key: project.key,
  no: String(i + 1).padStart(2, '0'),
  titleKey: `projects.items.${project.key}.title`
}))

const indexCount = String(projectIndex.length).padStart(2, '0')

const socialLinks: { icon: IconName; url: string; label: string }[] = [
  { icon: 'github', url: 'https://github.com/vhjihuang', label: 'GitHub' },
  { icon: 'linkedin', url: 'https://www.linkedin.com/in/vhjihuang', label: 'LinkedIn' }
]

const visibleSocialLinks = computed(() => socialLinks.filter(link => link.url))
</script>

<template>
  <section
    id="top"
    class="flex items-center bg-surface text-ink lg:min-h-[100svh]"
  >
    <div class="mx-auto w-full max-w-container px-6 pb-16 pt-24 sm:px-8 lg:py-16">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-24">
        <div>
          <p class="font-mono text-label uppercase tracking-[0.22em] text-ink-subtle">
            {{ t('role') }}
          </p>

          <h1 class="mt-6 text-hero font-semibold text-balance">
            {{ t('name') }}
          </h1>

          <p class="mt-6 max-w-[32ch] text-display font-light text-ink/70 dark:text-ink/65">
            {{ t('personal.tagline') }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              class="rounded-full bg-inverse-surface px-6 py-3 text-body font-medium text-inverse transition-transform hover:-translate-y-1"
            >
              {{ t('actions.viewProjects') }}
            </a>
            <a
              :href="resumeUrl"
              download="resume.pdf"
              class="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-body text-ink/75 transition-colors hover:border-ink/50 hover:text-ink dark:border-ink/25"
            >
              <AppIcon name="download" size="15" />
              {{ t('actions.downloadResume') }}
            </a>
          </div>

          <ul class="mt-12 flex items-center gap-3">
            <li v-for="link in visibleSocialLinks" :key="link.label">
              <a
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="link.label"
                :title="link.label"
                class="flex h-control-lg w-control-lg items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-[transform,color,border-color] hover:-translate-y-1 hover:border-ink/40 hover:text-ink"
              >
                <AppIcon :name="link.icon" size="17" />
              </a>
            </li>
            <li>
              <a
                :href="`mailto:${t('contact.email')}`"
                :aria-label="t('contact.email')"
                :title="t('contact.email')"
                class="flex h-control-lg w-control-lg items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-[transform,color,border-color] hover:-translate-y-1 hover:border-ink/40 hover:text-ink"
              >
                <AppIcon name="mail" size="17" />
              </a>
            </li>
          </ul>

          <dl
            class="mt-12 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-ink/10 pt-6 sm:grid-cols-3 lg:mt-16"
          >
            <div v-for="fact in facts" :key="fact.label">
              <dt class="font-mono text-label uppercase tracking-[0.18em] text-ink-subtle">
                {{ fact.label }}
              </dt>
              <dd class="mt-1 text-note leading-relaxed text-ink/70 dark:text-ink/65">
                {{ fact.value }}
              </dd>
            </div>
          </dl>
        </div>

        <aside
          class="rounded-lg border border-ink/10 bg-surface-soft/70 p-6 dark:bg-surface-soft"
          :aria-label="t('hero.indexLabel')"
        >
          <div class="flex items-baseline justify-between">
            <span class="font-mono text-label uppercase tracking-[0.18em] text-ink-subtle">
              {{ t('hero.indexLabel') }}
            </span>
            <span class="font-mono text-label text-ink-subtle">{{ indexCount }}</span>
          </div>

          <ol class="mt-3">
            <li v-for="item in projectIndex" :key="item.key">
              <a
                :href="`#project-${item.key}`"
                class="group flex items-center gap-4 border-t border-ink/10 py-3"
              >
                <span
                  class="font-mono text-label tabular-nums text-ink-subtle transition-colors group-hover:text-ink"
                >
                  {{ item.no }}
                </span>
                <span
                  class="text-body text-ink/80 transition-colors group-hover:text-ink dark:text-ink/75"
                >
                  {{ t(item.titleKey) }}
                </span>
                <span
                  class="ml-auto -translate-x-1 text-ink/35 opacity-0 transition-[transform,opacity] group-hover:translate-x-0 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
            </li>
          </ol>
        </aside>
      </div>
    </div>
  </section>
</template>

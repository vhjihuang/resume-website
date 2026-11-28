<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import { useMyI18n } from '@/composables/useMyI18n'

const { t } = useMyI18n()

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`
</script>

<template>
  <section id="about-me" class="scroll-mt-16 bg-surface-soft py-24">
    <div class="mx-auto max-w-container px-6 sm:px-8">
      <div class="grid gap-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-16">
        <div>
          <div class="flex items-center gap-4">
            <span class="font-mono text-xs tracking-[0.2em] text-ink-faint dark:text-ink-subtle">01</span>
            <span class="h-px w-12 bg-ink/20 dark:bg-surface/20" aria-hidden="true" />
          </div>

          <h2 class="mt-6 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {{ t('about.title') }}
          </h2>
        </div>

        <div>
          <p class="max-w-[62ch] text-lg font-light leading-relaxed text-ink-muted dark:text-ink-faint">
            {{ t('about.me') }}
          </p>

          <a
            :href="resumeUrl"
            download="resume.pdf"
            class="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm text-ink transition-colors hover:border-ink/40 hover:bg-inverse-surface hover:text-inverse dark:border-ink/20 dark:hover:border-ink/50 dark:hover:bg-surface dark:hover:text-ink"
          >
            <AppIcon name="download" size="15" />
            {{ t('resume') }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import AboutMe from '@/components/AboutMe.vue'
import AppIcon from '@/components/AppIcon.vue'
import Contact from '@/components/Contact.vue'
import Projects from '@/components/Projects.vue'
import Skills from '@/components/Skills.vue'
import TopMenu from '@/components/TopMenu.vue'
import { useMyI18n } from '@/composables/useMyI18n'

const { t } = useMyI18n()
const year = new Date().getFullYear()
</script>

<template>
  <div class="min-h-screen bg-surface text-ink dark:bg-surface-soft">
    <TopMenu />

    <main>
      <Contact />
      <AboutMe />
      <Skills />
      <Projects />
    </main>

    <footer id="contact" class="scroll-mt-16 border-t border-ink/10 bg-surface dark:bg-surface-soft">
      <div class="mx-auto max-w-container px-6 py-24 sm:px-8">
        <div class="flex items-center gap-4">
          <span class="font-mono text-xs tracking-[0.2em] text-ink-faint dark:text-ink-subtle">04</span>
          <span class="h-px w-12 bg-ink/20 dark:bg-surface/20" aria-hidden="true" />
        </div>

        <h2 class="mt-6 text-3xl font-medium tracking-tight sm:text-5xl">
          {{ t('contact.title') }}
        </h2>

        <p class="mt-6 max-w-[62ch] text-lg font-light leading-relaxed text-ink-muted dark:text-ink-faint">
          {{ t('contact.statement') }}
          <a
            :href="`mailto:${t('contact.email')}`"
            class="text-ink underline decoration-ink-faint underline-offset-4 transition-colors hover:decoration-ink"
          >
            {{ t('contact.email') }}
          </a>
        </p>

        <div class="mt-16 flex flex-col gap-4 border-t border-ink/5 pt-8 text-sm text-ink-subtle sm:flex-row sm:items-center sm:justify-between dark:border-ink/10 dark:text-ink-faint">
          <p>© {{ year }} {{ t('name') }}</p>

          <p class="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{{ t('contact.builtWith') }}</span>
            <span class="inline-flex items-center gap-1">
              <AppIcon name="vue" size="12" class="text-[#42b983]" />
              <AppIcon name="heart" size="10" class="text-rose-400" />
            </span>
          </p>

          <a
            href="https://github.com/vhjihuang/resume-website"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 transition-colors hover:text-ink"
          >
            <AppIcon name="github" size="14" />
            {{ t('contact.openSource') }}
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

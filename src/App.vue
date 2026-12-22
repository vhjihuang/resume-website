<script setup lang="ts">
import AboutMe from '@/components/AboutMe.vue'
import AppIcon from '@/components/AppIcon.vue'
import Contact from '@/components/Contact.vue'
import Projects from '@/components/Projects.vue'
import Skills from '@/components/Skills.vue'
import TopMenu from '@/components/TopMenu.vue'
import type { IconName } from '@/assets/icons'
import { useMyI18n } from '@/composables/useMyI18n'

const { t } = useMyI18n()
const year = new Date().getFullYear()

const footerSocialLinks: { icon: IconName; url: string; label: string }[] = [
  { icon: 'facebook', url: 'https://www.facebook.com/profile.php?id=61573768566491', label: 'Facebook' },
  { icon: 'discord', url: 'https://discord.gg/FY9nY2ChUf', label: 'Discord' }
]
</script>

<template>
  <div class="min-h-screen bg-surface text-ink">
    <TopMenu />

    <main>
      <Contact />
      <AboutMe />
      <Skills />
      <Projects />
    </main>

    <footer id="contact" class="scroll-mt-16 border-t border-ink/10 bg-surface">
      <div class="mx-auto max-w-container px-6 py-16 sm:px-8 md:py-24">
        <div class="flex items-center gap-4">
          <span class="font-mono text-label tracking-[0.2em] text-ink-subtle">04</span>
          <span class="h-px w-12 bg-ink/20" aria-hidden="true" />
        </div>

        <h2 class="mt-6 text-heading font-medium tracking-tight">
          {{ t('contact.title') }}
        </h2>

        <p class="mt-6 max-w-[62ch] text-subtitle font-light leading-relaxed text-ink-muted">
          {{ t('contact.statement') }}
          <a
            :href="`mailto:${t('contact.email')}`"
            class="text-ink underline decoration-ink-faint underline-offset-4 transition-colors hover:decoration-ink"
          >
            {{ t('contact.email') }}
          </a>
        </p>

        <ul class="mt-6 flex flex-wrap items-center gap-4 text-body text-ink-subtle">
          <li v-for="link in footerSocialLinks" :key="link.label">
            <a
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <AppIcon :name="link.icon" size="15" />
              {{ link.label }}
            </a>
          </li>
        </ul>

        <div class="mt-16 flex flex-col gap-4 border-t border-ink/5 pt-8 text-body text-ink-subtle sm:flex-row sm:items-center sm:justify-between dark:border-ink/10">
          <p>© {{ year }} {{ t('name') }}</p>

          <p class="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{{ t('contact.builtWith') }}</span>
            <span class="inline-flex items-center gap-1">
              <AppIcon name="vue" size="12" class="text-ink-subtle" />
              <AppIcon name="heart" size="10" class="text-ink-subtle" />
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

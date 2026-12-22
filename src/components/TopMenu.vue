<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { useMyI18n } from '@/composables/useMyI18n'
import { useTheme } from '@/composables/useTheme'

const { t, locale, toggleLocale } = useMyI18n()
const { isDark, toggleTheme } = useTheme()

const sections = [
  { name: 'about', id: 'about-me' },
  { name: 'skills', id: 'skills' },
  { name: 'projects', id: 'projects' },
  { name: 'contact', id: 'contact' }
] as const

const isMenuOpen = ref(false)
const isScrolled = ref(false)
let ticking = false

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    isScrolled.value = window.scrollY > 24
    ticking = false
  })
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') isMenuOpen.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 text-ink transition-colors duration-300"
    :class="isMenuOpen ? 'border-b border-ink/10 bg-surface dark:bg-surface-soft' : isScrolled ? 'border-b border-ink/10 bg-surface/85 backdrop-blur-md dark:bg-surface-soft/85' : 'border-b border-transparent bg-transparent'"
  >
    <nav class="mx-auto flex h-16 max-w-container items-center gap-8 px-6 sm:px-8" aria-label="Main">
      <a href="#top" class="font-mono text-body tracking-tight transition-opacity hover:opacity-70">
        &lt;Haojie /&gt;
      </a>

      <ul class="ml-auto hidden items-center gap-8 text-body md:flex">
        <li v-for="section in sections" :key="section.id">
          <a :href="`#${section.id}`" class="transition-opacity hover:opacity-60">
            {{ t(`menu.${section.name}`) }}
          </a>
        </li>
      </ul>

      <div class="ml-auto flex items-center gap-1 md:ml-0">
        <button
          type="button"
          class="flex h-control w-control items-center justify-center rounded-md transition-colors hover:bg-ink/5 dark:hover:bg-ink/10"
          :aria-label="t('actions.toggleTheme')"
          :title="t('actions.toggleTheme')"
          @click="toggleTheme"
        >
          <AppIcon :name="isDark ? 'sun' : 'moon'" size="16" />
        </button>
        <button
          type="button"
          class="flex h-control min-w-control items-center justify-center rounded-md px-2 font-mono text-label uppercase tracking-wide transition-colors hover:bg-ink/5 dark:hover:bg-ink/10"
          :aria-label="t('actions.toggleLanguage')"
          :title="t('actions.toggleLanguage')"
          @click="toggleLocale"
        >
          {{ locale === 'zh' ? 'EN' : '中' }}
        </button>
        <button
          type="button"
          class="flex h-control w-control items-center justify-center rounded-md transition-colors hover:bg-ink/5 md:hidden dark:hover:bg-ink/10"
          :aria-label="isMenuOpen ? t('actions.closeMenu') : t('actions.openMenu')"
          :aria-expanded="isMenuOpen"
          @click="isMenuOpen = !isMenuOpen"
        >
          <AppIcon :name="isMenuOpen ? 'close' : 'menu'" size="18" />
        </button>
      </div>
    </nav>

    <transition name="menu">
      <div v-show="isMenuOpen" class="md:hidden">
        <ul class="mx-auto max-w-container space-y-1 px-6 pb-6 pt-2 sm:px-8">
          <li v-for="section in sections" :key="section.id">
            <a
              :href="`#${section.id}`"
              class="block rounded-md px-2 py-3 text-body-lg transition-colors hover:bg-ink/5 dark:hover:bg-ink/10"
              @click="isMenuOpen = false"
            >
              {{ t(`menu.${section.name}`) }}
            </a>
          </li>
        </ul>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>

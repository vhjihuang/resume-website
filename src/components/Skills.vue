<script setup lang="ts">
import { useMyI18n } from '@/composables/useMyI18n'

const { t } = useMyI18n()

/** 每组能力都指向具体做过的东西，避免只列名词 */
const skillGroups = [
  { key: 'frontend', items: ['vueTs', 'dataUi', 'tooling'] },
  { key: 'ai', items: ['llm', 'agentSkill', 'guardrails'] },
  { key: 'backend', items: ['nodeApi', 'dataRealtime', 'dataBoundary'] }
]
</script>

<template>
  <section id="skills" class="scroll-mt-16 bg-surface py-24 dark:bg-surface-soft">
    <div class="mx-auto max-w-container px-6 sm:px-8">
      <div class="flex items-center gap-4">
        <span class="font-mono text-label tracking-[0.2em] text-ink-subtle">02</span>
        <span class="h-px w-12 bg-ink/20 dark:bg-surface/20" aria-hidden="true" />
      </div>

      <h2 class="mt-6 text-heading font-medium tracking-tight text-ink">
        {{ t('skills.title') }}
      </h2>

      <div class="mt-12 grid gap-12 md:grid-cols-3">
        <div v-for="group in skillGroups" :key="group.key">
          <h3 class="text-body font-medium uppercase tracking-wider text-ink-subtle">
            {{ t(`skills.groups.${group.key}`) }}
          </h3>

          <ul class="mt-6 space-y-4">
            <li v-for="item in group.items" :key="item">
              <p class="text-body font-medium text-ink">
                {{ t(`skills.items.${item}.name`) }}
              </p>
              <p class="mt-1 text-note leading-relaxed text-ink-subtle">
                {{ t(`skills.items.${item}.detail`) }}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

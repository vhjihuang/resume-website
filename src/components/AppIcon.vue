<script setup lang="ts">
import { computed } from 'vue'
import { icons, type IconDefinition, type IconName } from '@/assets/icons'

const props = withDefaults(
  defineProps<{
    name: IconName
    size?: string | number
  }>(),
  { size: '1em' }
)

const icon = computed<IconDefinition>(() => icons[props.name])
</script>

<template>
  <svg
    :viewBox="icon.viewBox"
    :width="size"
    :height="size"
    :fill="icon.stroke ? 'none' : 'currentColor'"
    :stroke="icon.stroke ? 'currentColor' : undefined"
    :stroke-width="icon.stroke ? 1.75 : undefined"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="icon.path" />
  </svg>
</template>

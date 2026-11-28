<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { useMyI18n } from '@/composables/useMyI18n'

const props = withDefaults(
  defineProps<{
    text: string
    speed?: number
    infinite?: boolean
  }>(),
  { speed: 80, infinite: false }
)

const { t, locale } = useMyI18n()
const displayText = ref('')
let timer: ReturnType<typeof setTimeout> | undefined
let deleting = false

function stop() {
  if (timer) clearTimeout(timer)
  timer = undefined
}

function run() {
  stop()
  displayText.value = ''
  deleting = false

  const fullText = t(props.text)
  const step = () => {
    if (deleting) {
      displayText.value = fullText.slice(0, Math.max(0, displayText.value.length - 1))
      if (displayText.value.length === 0) {
        deleting = false
        timer = setTimeout(step, 600)
        return
      }
    } else {
      displayText.value = fullText.slice(0, displayText.value.length + 1)
      if (displayText.value.length === fullText.length) {
        if (!props.infinite) return
        deleting = true
        timer = setTimeout(step, 2400)
        return
      }
    }
    timer = setTimeout(step, deleting ? props.speed / 2 : props.speed)
  }

  step()
}

watch([() => props.text, locale], run, { immediate: true })

onBeforeUnmount(stop)
</script>

<template>
  <!-- 用不可见的完整文案占位，打字过程中高度不随行数变化 -->
  <span class="grid">
    <span class="invisible col-start-1 row-start-1" aria-hidden="true">{{ t(text) }}|</span>
    <span class="col-start-1 row-start-1" aria-hidden="true">
      {{ displayText }}<span class="cursor">|</span>
    </span>
    <span class="sr-only">{{ t(text) }}</span>
  </span>
</template>

<style scoped>
.cursor {
  animation: blink 1.1s steps(2, start) infinite;
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cursor {
    animation: none;
  }
}
</style>

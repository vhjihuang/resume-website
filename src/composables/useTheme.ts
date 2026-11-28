import { ref } from 'vue'

const STORAGE_KEY = 'theme'

// index.html 中的内联脚本已在首帧前写好 dark 类，这里直接读取，避免闪烁
const isDark = ref(document.documentElement.classList.contains('dark'))

function apply(dark: boolean) {
  const root = document.documentElement
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  } catch {
    // 存储不可用时仅影响持久化
  }
}

apply(isDark.value)

export function useTheme() {
  return {
    isDark,
    toggleTheme: () => {
      isDark.value = !isDark.value
      apply(isDark.value)
    }
  }
}

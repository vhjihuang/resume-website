import { useI18n } from 'vue-i18n'
import type { Locale } from '@/plugins/i18n'

const STORAGE_KEY = 'locale'

export function useMyI18n() {
  const { t, locale } = useI18n({ useScope: 'global' })

  function setLocale(next: Locale) {
    locale.value = next
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en'
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // 存储不可用时仅影响持久化
    }
  }

  function toggleLocale() {
    setLocale(locale.value === 'zh' ? 'en' : 'zh')
  }

  return { t, locale, setLocale, toggleLocale }
}

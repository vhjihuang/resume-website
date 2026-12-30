import { useI18n } from 'vue-i18n'
import { applyDocumentLang, LOCALE_STORAGE_KEY, type Locale } from '@/plugins/i18n'

export function useMyI18n() {
  const { t, locale } = useI18n({ useScope: 'global' })

  function toggleLocale() {
    const next: Locale = locale.value === 'zh' ? 'en' : 'zh'
    locale.value = next
    applyDocumentLang(next)
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      // 存储不可用时仅影响持久化
    }
  }

  return { t, locale, toggleLocale }
}

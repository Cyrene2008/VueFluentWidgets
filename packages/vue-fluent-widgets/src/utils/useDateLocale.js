import { computed, inject, unref } from 'vue'

export function useDateLocale(props) {
  const inherited = inject('locale', 'zh-CN')
  const locale = computed(() => {
    try {
      return Intl.getCanonicalLocales(props.locale || unref(inherited))[0] || 'zh-CN'
    } catch {
      return 'zh-CN'
    }
  })
  const labels = computed(() => locale.value.startsWith('zh')
    ? { year: '年', month: '月', day: '日', accept: '确定', cancel: '取消', select: '选择日期', prev: '上一页', next: '下一页' }
    : { year: 'Year', month: 'Month', day: 'Day', accept: 'Accept', cancel: 'Cancel', select: 'Select a date', prev: 'Previous', next: 'Next' })
  const format = options => new Intl.DateTimeFormat(locale.value, { ...options, calendar: 'gregory', timeZone: 'UTC' })
  return { locale, labels, format }
}

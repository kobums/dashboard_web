// 날짜 유틸 — 전부 로컬(한국) 날짜 기준. toISOString 은 UTC 라 오전 9시 전엔 하루 전 날짜가 나와
// 아침에 폰으로 열면 오늘 기록이 빠지고 이번 주 범위가 하루 어긋났다.

export const WEEKDAY_SHORT = ['일', '월', '화', '수', '목', '금', '토'] as const

// 로컬 날짜 YYYY-MM-DD
export function localISO(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function shiftDay(iso: string, delta: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  return localISO(new Date(y, m - 1, d + delta))
}

// "2026-11-09" → "11/9"
export const shortDate = (iso: string) => `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}`

// Date → "11/9" (차트 축 라벨)
export const monthDay = (d: Date) => `${d.getMonth() + 1}/${d.getDate()}`

export function monthKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export function shiftMonth(key: string, delta: number): string {
  const [y, m] = key.split('-').map(Number)
  return monthKey(new Date(y, m - 1 + delta, 1))
}

// "12월 14일 (월) · 오늘" — 오늘·어제만 덧붙인다
export function dateLabel(iso: string, today = localISO(new Date())): string {
  const [y, m, d] = iso.split('-').map(Number)
  const wd = WEEKDAY_SHORT[new Date(y, m - 1, d).getDay()]
  const rel = iso === today ? '오늘' : iso === shiftDay(today, -1) ? '어제' : ''
  return `${m}월 ${d}일 (${wd})${rel ? ` · ${rel}` : ''}`
}

// "2026-09-29 12:00:00" → "N분 전" (서버는 Asia/Seoul 로컬 시각)
export function timeAgo(stamp: string): string {
  if (!stamp) return ''
  const t = new Date(stamp.replace(' ', 'T'))
  if (Number.isNaN(t.getTime())) return stamp
  const min = Math.round((Date.now() - t.getTime()) / 60000)
  if (min < 1) return '방금'
  if (min < 60) return `${min}분 전`
  const h = Math.round(min / 60)
  if (h < 24) return `${h}시간 전`
  return `${Math.round(h / 24)}일 전`
}

// "마지막 가입 오늘" / "마지막 가입 3일 전" — ts 가 비면 empty
export function daysAgoText(prefix: string, ts: string, empty: string): string {
  if (!ts) return empty
  const days = Math.floor((Date.now() - new Date(ts.replace(' ', 'T')).getTime()) / 86400000)
  if (days <= 0) return `${prefix} 오늘`
  return `${prefix} ${days}일 전`
}

// 숫자 표기 공용 — 식단·웨이트가 같이 쓴다.

export const round1 = (v: number) => Math.round(v * 10) / 10

// 부호 붙인 증감: "+120kcal" / "−0.4kg" / "±0kg" (digits = 소수 자릿수)
export function signed(v: number, unit: string, digits = 0): string {
  const p = 10 ** digits
  const r = Math.round(v * p) / p
  if (r === 0) return `±0${unit}`
  return `${r > 0 ? '+' : '−'}${Math.abs(r).toLocaleString()}${unit}`
}

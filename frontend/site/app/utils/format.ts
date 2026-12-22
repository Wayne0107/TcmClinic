/** 2026-10-09T14:13:00+08:00 → 2026年10月9日 */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number)
  return `${year}年${month}月${day}日`
}

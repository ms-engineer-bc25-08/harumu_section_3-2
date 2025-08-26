export const toYmd = (iso: string) => iso
export const toYm = (iso: string) => iso.slice(0, 7) // YYYY-MM

export const formatDateJa = (iso: string) => {
  const d = new Date(iso + 'T00:00:00')
  const y = d.getFullYear()
  const m = d.getMonth() + 1
  const day = d.getDate()
  const w = '日月火水木金土'[d.getDay()]
  return `${y}年${m}月${day}日(${w})`
}

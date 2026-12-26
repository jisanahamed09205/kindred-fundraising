export const money = n => '$' + n.toFixed(2)
export function parseIds(raw) {
  try {
    const v = JSON.parse(raw)
    if (!Array.isArray(v)) return []
    // the old site stored whole objects, this one stores ids
    return [...new Set(v.map(x => Number(x?.id ?? x)).filter(Number.isInteger))]
  } catch { return [] }
}
export function filterCampaigns(list, { q = '', category = 'All', max = Infinity, sort = 'featured' }) {
  const s = q.trim().toLowerCase()
  const out = list.filter(c => (category === 'All' || c.category === category) && c.price <= max &&
    `${c.title} ${c.category}`.toLowerCase().includes(s))
  if (sort === 'low') out.sort((a, b) => a.price - b.price)
  if (sort === 'high') out.sort((a, b) => b.price - a.price)
  return out
}

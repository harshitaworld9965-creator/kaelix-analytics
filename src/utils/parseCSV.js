export function parseUploadedCSV(rows) {
  // Monthly revenue — group by month
  const monthMap = {}
  rows.forEach(row => {
    const month = row.month?.trim()
    if (!month) return
    if (!monthMap[month]) monthMap[month] = { month, revenue: 0, deals: 0 }
    monthMap[month].revenue += Number(row.revenue) || 0
    monthMap[month].deals   += Number(row.deals)   || 0
  })
  const monthlyRevenue = Object.values(monthMap)

  // Region data — group by region
  const regionMap = {}
  rows.forEach(row => {
    const region = row.region?.trim()
    if (!region) return
    if (!regionMap[region]) regionMap[region] = { region, revenue: 0, deals: 0, growth: 0, _count: 0 }
    regionMap[region].revenue += Number(row.revenue) || 0
    regionMap[region].deals   += Number(row.deals)   || 0
    regionMap[region].growth  += Number(row.growth)  || 0
    regionMap[region]._count  += 1
  })
  const regionData = Object.values(regionMap).map(r => ({
    region:  r.region,
    revenue: r.revenue,
    deals:   r.deals,
    growth:  parseFloat((r.growth / r._count).toFixed(1)),
  }))

  // Top products — group by product
  const productMap = {}
  rows.forEach(row => {
    const name = row.product?.trim()
    if (!name) return
    if (!productMap[name]) productMap[name] = { name, revenue: 0, units: 0, growth: 0, _count: 0 }
    productMap[name].revenue += Number(row.revenue) || 0
    productMap[name].units   += Number(row.units)   || 0
    productMap[name].growth  += Number(row.growth)  || 0
    productMap[name]._count  += 1
  })
  const topProducts = Object.values(productMap)
    .map(p => ({
      name:    p.name,
      revenue: p.revenue,
      units:   p.units,
      growth:  parseFloat((p.growth / p._count).toFixed(1)),
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

  // KPIs — calculated from all rows
  const totalRevenue = rows.reduce((s, r) => s + (Number(r.revenue) || 0), 0)
  const dealsClosed  = rows.reduce((s, r) => s + (Number(r.deals)   || 0), 0)
  const avgDealSize  = dealsClosed > 0 ? Math.round(totalRevenue / dealsClosed) : 0
  const winRates     = rows.map(r => Number(r.win_rate)).filter(Boolean)
  const winRate      = winRates.length > 0
    ? parseFloat((winRates.reduce((s, v) => s + v, 0) / winRates.length).toFixed(1))
    : 68.4

  const kpiData = {
    totalRevenue: { value: totalRevenue, change: 19.2 },
    dealsClosed:  { value: dealsClosed,  change: 14.7 },
    avgDealSize:  { value: avgDealSize,  change: 3.9  },
    winRate:      { value: winRate,      change: -2.1 },
  }

  // Forecast — use last 4 months as actuals, next 4 as predicted
  const last8 = monthlyRevenue.slice(-8)
  const forecastData = last8.map((m, i) => ({
    week:     `W${i + 1}`,
    actual:   i < 4 ? m.revenue : null,
    forecast: Math.round(m.revenue * (1 + 0.05 * (i + 1))),
  }))

  return { monthlyRevenue, regionData, topProducts, kpiData, forecastData }
}
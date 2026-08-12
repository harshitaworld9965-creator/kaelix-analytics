import { motion } from 'framer-motion'
import { monthlyRevenue, regionData, topProducts } from '../data/salesData'

export default function ReportsPage() {
  return (
    <div>
      <div style={{ marginBottom: '1.75rem' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 600, color: 'var(--text)' }}>
          Reports
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '4px' }}>
          FY 2024 · Detailed breakdown
        </p>
      </div>

      {/* Monthly table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '1.5rem',
          marginBottom: '1.25rem',
        }}
      >
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: 'var(--text)', marginBottom: '1.25rem' }}>
          Monthly Revenue Report
        </p>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['Month', 'Revenue', 'Deals', 'Avg Deal Size', 'MoM Growth'].map((h) => (
                <th key={h} style={{
                  textAlign: 'left',
                  padding: '0 0 0.75rem 0',
                  fontSize: '0.7rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--text-dim)',
                  fontWeight: 500,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {monthlyRevenue.map((row, i) => {
              const prev = monthlyRevenue[i - 1]
              const growth = prev ? (((row.revenue - prev.revenue) / prev.revenue) * 100).toFixed(1) : null
              const avgDeal = Math.round(row.revenue / row.deals)
              return (
                <tr key={row.month} style={{ borderBottom: '1px solid rgba(30,37,48,0.6)' }}>
                  <td style={{ padding: '0.75rem 0', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-dim)' }}>{row.month}</td>
                  <td style={{ padding: '0.75rem 0', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--signal)' }}>
                    ${row.revenue.toLocaleString()}
                  </td>
                  <td style={{ padding: '0.75rem 0', fontSize: '0.85rem', color: 'var(--text)' }}>{row.deals}</td>
                  <td style={{ padding: '0.75rem 0', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text)' }}>
                    ${avgDeal.toLocaleString()}
                  </td>
                  <td style={{ padding: '0.75rem 0', fontSize: '0.8rem', color: growth === null ? 'var(--text-dim)' : parseFloat(growth) >= 0 ? 'var(--green)' : 'var(--red)' }}>
                    {growth === null ? '—' : `${parseFloat(growth) >= 0 ? '▲' : '▼'} ${Math.abs(growth)}%`}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </motion.div>

      {/* Region table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '1.5rem',
        }}
      >
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: 'var(--text)', marginBottom: '1.25rem' }}>
          Regional Breakdown
        </p>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['Region', 'Revenue', 'Deals', 'Growth'].map((h) => (
                <th key={h} style={{
                  textAlign: 'left',
                  padding: '0 0 0.75rem 0',
                  fontSize: '0.7rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--text-dim)',
                  fontWeight: 500,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {regionData.map((row) => (
              <tr key={row.region} style={{ borderBottom: '1px solid rgba(30,37,48,0.6)' }}>
                <td style={{ padding: '0.75rem 0', fontSize: '0.85rem', color: 'var(--text)' }}>{row.region}</td>
                <td style={{ padding: '0.75rem 0', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--signal)' }}>
                  ${row.revenue.toLocaleString()}
                </td>
                <td style={{ padding: '0.75rem 0', fontSize: '0.85rem', color: 'var(--text)' }}>{row.deals}</td>
                <td style={{ padding: '0.75rem 0', fontSize: '0.8rem', color: 'var(--green)' }}>▲ {row.growth}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
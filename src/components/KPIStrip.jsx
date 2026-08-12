import { motion } from 'framer-motion'
import { kpiData } from '../data/salesData'
import { useData } from '../context/DataContext'

const cards = [
  { label: 'Total Revenue',  key: 'totalRevenue', prefix: '$', format: (v) => (v / 1e6).toFixed(2) + 'M' },
  { label: 'Deals Closed',   key: 'dealsClosed',  prefix: '',  format: (v) => v.toLocaleString() },
  { label: 'Avg Deal Size',  key: 'avgDealSize',  prefix: '$', format: (v) => v.toLocaleString() },
  { label: 'Win Rate',       key: 'winRate',      prefix: '',  format: (v) => v + '%' },
]

export default function KPIStrip() {
    const { data } = useData()
const kpiData = data.kpiData
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '1rem',
      marginBottom: '1.5rem',
    }}>
      {cards.map((card, i) => {
        const { value, change } = kpiData[card.key]
        const positive = change >= 0

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '1.25rem',
            }}
          >
            <p style={{
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              color: 'var(--text-dim)',
              marginBottom: '0.5rem',
              textTransform: 'uppercase',
            }}>
              {card.label}
            </p>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.6rem',
              fontWeight: 600,
              color: 'var(--signal)',
              lineHeight: 1,
              marginBottom: '0.5rem',
            }}>
              {card.prefix}{card.format(value)}
            </p>
            <p style={{
              fontSize: '0.75rem',
              color: positive ? 'var(--green)' : 'var(--red)',
              fontFamily: 'var(--font-mono)',
            }}>
              {positive ? '▲' : '▼'} {Math.abs(change)}% vs last year
            </p>
          </motion.div>
        )
      })}
    </div>
  )
}
import { motion } from 'framer-motion'
import { topProducts } from '../data/salesData'
import { useData } from '../context/DataContext'

const maxRevenue = Math.max(...topProducts.map(p => p.revenue))

export default function TopProducts() {
    const { data } = useData()
const topProducts = data.topProducts
const maxRevenue = Math.max(...topProducts.map(p => p.revenue))
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '1.5rem',
      }}
    >
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.8rem',
        letterSpacing: '0.1em',
        color: 'var(--text-dim)',
        textTransform: 'uppercase',
        marginBottom: '0.25rem',
      }}>Ranked</p>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.1rem',
        fontWeight: 600,
        color: 'var(--text)',
        marginBottom: '1.5rem',
      }}>Top Products</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {topProducts.map((product, i) => {
          const barWidth = (product.revenue / maxRevenue) * 100
          return (
            <div key={product.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--signal)',
                    minWidth: '16px',
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text)' }}>{product.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-dim)',
                  }}>
                    ${(product.revenue / 1000).toFixed(0)}k
                  </span>
                  <span style={{
                    fontSize: '0.7rem',
                    color: 'var(--green)',
                  }}>
                    ▲{product.growth}%
                  </span>
                </div>
              </div>
              <div style={{
                height: '3px',
                background: 'var(--border)',
                borderRadius: '2px',
                overflow: 'hidden',
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${barWidth}%` }}
                  transition={{ duration: 0.8, delay: 0.6 + i * 0.1, ease: 'easeOut' }}
                  style={{
                    height: '100%',
                    background: 'var(--signal)',
                    borderRadius: '2px',
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
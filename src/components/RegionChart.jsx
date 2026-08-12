import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { regionData } from '../data/salesData'
import { useData } from '../context/DataContext'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--surface-2)',
      border: '1px solid var(--border)',
      borderRadius: '8px',
      padding: '0.75rem 1rem',
    }}>
      <p style={{ color: 'var(--text-dim)', fontSize: '0.75rem', marginBottom: '4px' }}>{label}</p>
      <p style={{ color: 'var(--signal)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
        ${(payload[0].value / 1000).toFixed(0)}k
      </p>
      <p style={{ color: 'var(--green)', fontSize: '0.75rem', marginTop: '2px' }}>
        ▲ {regionData.find(r => r.region === label)?.growth}% growth
      </p>
    </div>
  )
}

const COLORS = ['#00E5C4', '#00C48C', '#009E72', '#007A58']

export default function RegionChart() {
    const { data } = useData()
const regionData = data.regionData
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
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
      }}>Breakdown</p>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.1rem',
        fontWeight: 600,
        color: 'var(--text)',
        marginBottom: '1.5rem',
      }}>Revenue by Region</p>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={regionData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="#1E2530" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="region"
            tick={{ fill: '#5A6A7A', fontSize: 11, fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#5A6A7A', fontSize: 11, fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v / 1000}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,229,196,0.04)' }} />
          <Bar dataKey="revenue" radius={[4, 4, 0, 0]} maxBarSize={48}>
            {regionData.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
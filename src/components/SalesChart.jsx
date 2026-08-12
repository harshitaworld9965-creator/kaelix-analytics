import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import { monthlyRevenue } from '../data/salesData'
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
    </div>
  )
}

export default function SalesChart() {
    const { data } = useData()
const monthlyRevenue = data.monthlyRevenue
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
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
      }}>Revenue</p>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.1rem',
        fontWeight: 600,
        color: 'var(--text)',
        marginBottom: '1.5rem',
      }}>Monthly Performance</p>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={monthlyRevenue} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00E5C4" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#00E5C4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#1E2530" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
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
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#00E5C4"
            strokeWidth={2}
            fill="url(#revenueGrad)"
            dot={false}
            activeDot={{ r: 4, fill: '#00E5C4', strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
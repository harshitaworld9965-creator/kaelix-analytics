import { motion } from 'framer-motion'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { forecastData } from '../data/salesData'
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
      <p style={{ color: 'var(--text-dim)', fontSize: '0.75rem', marginBottom: '6px' }}>{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{
          color: p.dataKey === 'actual' ? 'var(--signal)' : '#7C6FCD',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.85rem',
        }}>
          {p.dataKey === 'actual' ? 'Actual' : 'AI Forecast'}: ${(p.value / 1000).toFixed(0)}k
        </p>
      ))}
    </div>
  )
}

export default function ForecastChart() {
    const { data } = useData()
const forecastData = data.forecastData
  return (
    
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '1.5rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            color: 'var(--text-dim)',
            textTransform: 'uppercase',
            marginBottom: '0.25rem',
          }}>Predictive</p>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.1rem',
            fontWeight: 600,
            color: 'var(--text)',
          }}>8-Week Forecast</p>
        </div>
        <span style={{
          background: 'rgba(124,111,205,0.12)',
          color: '#7C6FCD',
          fontSize: '0.65rem',
          fontWeight: 600,
          letterSpacing: '0.1em',
          padding: '4px 10px',
          borderRadius: '20px',
          border: '1px solid rgba(124,111,205,0.25)',
        }}>
          AI POWERED
        </span>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1rem' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          <span style={{ width: 20, height: 2, background: 'var(--signal)', display: 'inline-block', borderRadius: 2 }} />
          Actual
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          <span style={{ width: 20, height: 2, background: '#7C6FCD', display: 'inline-block', borderRadius: 2, borderTop: '2px dashed #7C6FCD' }} />
          AI Forecast
        </span>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={forecastData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="#1E2530" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="week"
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
          <Line
            type="monotone"
            dataKey="actual"
            stroke="#00E5C4"
            strokeWidth={2}
            dot={{ r: 3, fill: '#00E5C4', strokeWidth: 0 }}
            activeDot={{ r: 5 }}
            connectNulls={false}
          />
          <Line
            type="monotone"
            dataKey="forecast"
            stroke="#7C6FCD"
            strokeWidth={2}
            strokeDasharray="5 4"
            dot={{ r: 3, fill: '#7C6FCD', strokeWidth: 0 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
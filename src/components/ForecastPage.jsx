import { motion } from 'framer-motion'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { forecastData } from '../data/salesData'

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
      {payload.map((p) => p.value && (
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

const projectedTotal = forecastData
  .filter(d => d.actual === null)
  .reduce((sum, d) => sum + d.forecast, 0)

export default function ForecastPage() {
  return (
    <div>
      <div style={{ marginBottom: '1.75rem' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 600, color: 'var(--text)' }}>
          Forecast
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '4px' }}>
          AI-powered predictions · Next 4 weeks
        </p>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.25rem' }}>
        {[
          { label: 'Projected Revenue (4w)', value: `$${(projectedTotal / 1000).toFixed(0)}k`, color: 'var(--signal)' },
          { label: 'Avg Weekly Forecast',    value: `$${(projectedTotal / 4 / 1000).toFixed(0)}k`, color: 'var(--signal)' },
          { label: 'Model Confidence',       value: '91.4%', color: 'var(--green)' },
        ].map((card, i) => (
          <motion.div
            key={card.label}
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
            <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
              {card.label}
            </p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 600, color: card.color }}>
              {card.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Full forecast chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '1.5rem',
          marginBottom: '1.25rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: 'var(--text)' }}>
            8-Week Actual vs Forecast
          </p>
          <span style={{
            background: 'rgba(124,111,205,0.12)',
            color: '#7C6FCD',
            fontSize: '0.65rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            padding: '4px 10px',
            borderRadius: '20px',
            border: '1px solid rgba(124,111,205,0.25)',
          }}>AI POWERED</span>
        </div>
        <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
            <span style={{ width: 20, height: 2, background: 'var(--signal)', display: 'inline-block' }} /> Actual
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
            <span style={{ width: 20, height: 2, background: '#7C6FCD', display: 'inline-block' }} /> AI Forecast
          </span>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={forecastData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
            <CartesianGrid stroke="#1E2530" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" tick={{ fill: '#5A6A7A', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#5A6A7A', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine x="W4" stroke="var(--border)" strokeDasharray="4 4" label={{ value: 'Today', fill: '#5A6A7A', fontSize: 11 }} />
            <Line type="monotone" dataKey="actual" stroke="#00E5C4" strokeWidth={2} dot={{ r: 4, fill: '#00E5C4', strokeWidth: 0 }} connectNulls={false} />
            <Line type="monotone" dataKey="forecast" stroke="#7C6FCD" strokeWidth={2} strokeDasharray="5 4" dot={{ r: 4, fill: '#7C6FCD', strokeWidth: 0 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Weekly breakdown table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '1.5rem',
        }}
      >
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: 'var(--text)', marginBottom: '1.25rem' }}>
          Weekly Breakdown
        </p>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['Week', 'Actual', 'Forecast', 'Variance', 'Status'].map((h) => (
                <th key={h} style={{ textAlign: 'left', padding: '0 0 0.75rem 0', fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {forecastData.map((row) => {
              const variance = row.actual ? (((row.actual - row.forecast) / row.forecast) * 100).toFixed(1) : null
              return (
                <tr key={row.week} style={{ borderBottom: '1px solid rgba(30,37,48,0.6)' }}>
                  <td style={{ padding: '0.75rem 0', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-dim)' }}>{row.week}</td>
                  <td style={{ padding: '0.75rem 0', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: row.actual ? 'var(--signal)' : 'var(--text-dim)' }}>
                    {row.actual ? `$${(row.actual / 1000).toFixed(0)}k` : '—'}
                  </td>
                  <td style={{ padding: '0.75rem 0', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#7C6FCD' }}>
                    ${(row.forecast / 1000).toFixed(0)}k
                  </td>
                  <td style={{ padding: '0.75rem 0', fontSize: '0.8rem', color: variance === null ? 'var(--text-dim)' : parseFloat(variance) >= 0 ? 'var(--green)' : 'var(--red)' }}>
                    {variance === null ? '—' : `${parseFloat(variance) >= 0 ? '▲' : '▼'} ${Math.abs(variance)}%`}
                  </td>
                  <td style={{ padding: '0.75rem 0' }}>
                    <span style={{
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      padding: '3px 8px',
                      borderRadius: '20px',
                      background: row.actual ? 'rgba(0,196,140,0.1)' : 'rgba(124,111,205,0.1)',
                      color: row.actual ? 'var(--green)' : '#7C6FCD',
                      border: `1px solid ${row.actual ? 'rgba(0,196,140,0.2)' : 'rgba(124,111,205,0.2)'}`,
                    }}>
                      {row.actual ? 'COMPLETE' : 'PREDICTED'}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
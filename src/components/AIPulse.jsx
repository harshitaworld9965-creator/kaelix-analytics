import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAIInsights } from '../hooks/useAIInsights'
import { monthlyRevenue, regionData, topProducts, kpiData } from '../data/salesData'
import { useData } from '../context/DataContext'

export default function AIPulse() {
  const { insights, loading, error, generateInsights } = useAIInsights()


  useEffect(() => {
    generateInsights(salesSummary)
  }, [])
  const { data } = useData()
const salesSummary = data

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '1.5rem',
        marginTop: '1.5rem',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: 'var(--signal)',
              animation: loading ? 'none' : 'pulse 2s infinite',
            }} />
          </div>
          <div>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.1rem',
              fontWeight: 600,
              color: 'var(--text)',
            }}>AI Pulse</p>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
              Live insights · LLaMA 3.3 70B
            </p>
          </div>
        </div>
        <button
          onClick={() => generateInsights(salesSummary)}
          disabled={loading}
          style={{
            background: 'var(--signal-dim)',
            border: '1px solid rgba(0,229,196,0.2)',
            color: 'var(--signal)',
            borderRadius: '8px',
            padding: '0.5rem 1rem',
            fontSize: '0.75rem',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.5 : 1,
          }}
        >
          {loading ? 'Generating...' : '↺ Refresh Insights'}
        </button>
      </div>

      {/* Error */}
      {error && (
        <p style={{ color: 'var(--red)', fontSize: '0.8rem', marginBottom: '1rem' }}>{error}</p>
      )}

      {/* Loading skeleton */}
      {loading && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{
              height: '72px',
              background: 'var(--surface-2)',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              animation: 'shimmer 1.5s infinite',
            }} />
          ))}
        </div>
      )}

      {/* Insights grid */}
      {!loading && insights.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
          <AnimatePresence>
            {insights.map((insight, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  borderLeft: '3px solid var(--signal)',
                  borderRadius: '8px',
                  padding: '0.875rem',
                }}
              >
                <p style={{
                  fontSize: '0.78rem',
                  color: 'var(--text)',
                  lineHeight: 1.5,
                }}>
                  {insight}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Empty state */}
      {!loading && insights.length === 0 && !error && (
        <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', textAlign: 'center', padding: '2rem' }}>
          Click "Refresh Insights" to generate AI analysis
        </p>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.4); }
        }
        @keyframes shimmer {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </motion.div>
  )
}
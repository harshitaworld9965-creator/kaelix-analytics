import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAIInsights } from '../hooks/useAIInsights'
import { monthlyRevenue, regionData, topProducts, kpiData } from '../data/salesData'

const salesSummary = { monthlyRevenue, regionData, topProducts, kpiData }

export default function AIInsightsPage() {
  const { insights, loading, error, generateInsights } = useAIInsights()

  useEffect(() => {
    generateInsights(salesSummary)
  }, [])

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.75rem' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 600, color: 'var(--text)' }}>
            AI Insights
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '4px' }}>
            LLaMA 3.3 70B · Real-time analysis
          </p>
        </div>
        <button
          onClick={() => generateInsights(salesSummary)}
          disabled={loading}
          style={{
            background: 'var(--signal-dim)',
            border: '1px solid rgba(0,229,196,0.2)',
            color: 'var(--signal)',
            borderRadius: '8px',
            padding: '0.6rem 1.25rem',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.5 : 1,
          }}
        >
          {loading ? 'Generating...' : '↺ Regenerate'}
        </button>
      </div>

      {error && (
        <div style={{
          background: 'rgba(255,77,106,0.08)',
          border: '1px solid rgba(255,77,106,0.2)',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '1rem',
          color: 'var(--red)',
          fontSize: '0.85rem',
        }}>
          {error}
        </div>
      )}

      {loading && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{
              height: '100px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              animation: 'shimmer 1.5s infinite',
            }} />
          ))}
        </div>
      )}

      {!loading && insights.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          <AnimatePresence>
            {insights.map((insight, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.1 }}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderLeft: '3px solid var(--signal)',
                  borderRadius: '12px',
                  padding: '1.25rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--signal)',
                    marginTop: '2px',
                    minWidth: '20px',
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text)', lineHeight: 1.6 }}>
                    {insight}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <style>{`
        @keyframes shimmer {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  )
}
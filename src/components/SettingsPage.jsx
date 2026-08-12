import { motion } from 'framer-motion'
import { useState } from 'react'

const fields = [
  { label: 'Company Name',    defaultValue: 'Kaelix Corp',           type: 'text'  },
  { label: 'Fiscal Year',     defaultValue: '2024',                  type: 'text'  },
  { label: 'Default Region',  defaultValue: 'All Regions',           type: 'text'  },
  { label: 'Currency',        defaultValue: 'USD ($)',                type: 'text'  },
  { label: 'AI Model',        defaultValue: 'llama-3.3-70b-versatile', type: 'text' },
  { label: 'Refresh Interval',defaultValue: 'On demand',             type: 'text'  },
]

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div>
      <div style={{ marginBottom: '1.75rem' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 600, color: 'var(--text)' }}>
          Settings
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '4px' }}>
          Platform configuration
        </p>
      </div>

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
          General
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {fields.map((field) => (
            <div key={field.label}>
              <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                {field.label}
              </label>
              <input
                defaultValue={field.defaultValue}
                type={field.type}
                style={{
                  width: '100%',
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  padding: '0.6rem 0.875rem',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(0,229,196,0.4)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '1.5rem',
          marginBottom: '1.5rem',
        }}
      >
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: 'var(--text)', marginBottom: '1.25rem' }}>
          AI Engine
        </p>
        {[
          { label: 'Auto-generate insights on load', on: true  },
          { label: 'Show confidence scores',         on: false },
          { label: 'Enable forecast predictions',    on: true  },
        ].map((toggle) => (
          <div key={toggle.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text)' }}>{toggle.label}</span>
            <div style={{
              width: 36, height: 20,
              borderRadius: 10,
              background: toggle.on ? 'var(--signal)' : 'var(--border)',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}>
              <div style={{
                position: 'absolute',
                top: 3, left: toggle.on ? 18 : 3,
                width: 14, height: 14,
                borderRadius: '50%',
                background: 'white',
                transition: 'left 0.2s',
              }} />
            </div>
          </div>
        ))}
      </motion.div>

      <button
        onClick={handleSave}
        style={{
          background: saved ? 'rgba(0,196,140,0.1)' : 'var(--signal)',
          color: saved ? 'var(--green)' : 'var(--ink)',
          border: saved ? '1px solid rgba(0,196,140,0.3)' : 'none',
          borderRadius: '8px',
          padding: '0.7rem 1.75rem',
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: '0.875rem',
          cursor: 'pointer',
          transition: 'all 0.2s',
        }}
      >
        {saved ? '✓ Saved' : 'Save Changes'}
      </button>
    </div>
  )
}
import { motion } from 'framer-motion'

const navItems = [
  { icon: '▦', label: 'Dashboard'   },
  { icon: '↗', label: 'Reports'     },
  { icon: '◈', label: 'Forecast'    },
  { icon: '◎', label: 'AI Insights' },
  { icon: '⊙', label: 'Settings'    },
]

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside style={{
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '2rem 1.25rem',
      height: '100vh',
      position: 'sticky',
      top: 0,
    }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.25rem',
          fontWeight: 700,
          letterSpacing: '0.15em',
          color: 'var(--signal)',
        }}>KAELIX</h1>
        <p style={{
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          color: 'var(--text-dim)',
          marginTop: '2px',
        }}>ANALYTICS</p>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {navItems.map((item) => {
          const active = activePage === item.label
          return (
            <motion.button
              key={item.label}
              onClick={() => setActivePage(item.label)}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.15 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.625rem 0.75rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                background: active ? 'var(--signal-dim)' : 'transparent',
                color: active ? 'var(--signal)' : 'var(--text-dim)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                fontWeight: active ? 500 : 400,
                textAlign: 'left',
                width: '100%',
                borderLeft: active ? '2px solid var(--signal)' : '2px solid transparent',
              }}
            >
              <span style={{ fontSize: '1rem' }}>{item.icon}</span>
              {item.label}
            </motion.button>
          )
        })}
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <div style={{
          background: 'var(--signal-dim)',
          border: '1px solid rgba(0,229,196,0.2)',
          borderRadius: '8px',
          padding: '0.75rem',
        }}>
          <p style={{ fontSize: '0.7rem', color: 'var(--signal)', fontWeight: 500, marginBottom: '2px' }}>AI ENGINE</p>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>LLaMA 3.3 70B · Active</p>
        </div>
      </div>
    </aside>
  )
}
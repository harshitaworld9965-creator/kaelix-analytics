import { useState } from 'react'
import { useData } from './context/DataContext'
import Sidebar from './components/Sidebar'
import KPIStrip from './components/KPIStrip'
import SalesChart from './components/SalesChart'
import RegionChart from './components/RegionChart'
import ForecastChart from './components/ForecastChart'
import TopProducts from './components/TopProducts'
import AIPulse from './components/AIPulse'
import ReportsPage from './components/ReportsPage'
import ForecastPage from './components/ForecastPage'
import AIInsightsPage from './components/AIInsightsPage'
import SettingsPage from './components/SettingsPage'
import UploadPage from './components/UploadPage'

function DashboardPage() {
  return (
    <>
      <div style={{ marginBottom: '1.75rem' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 600, color: 'var(--text)' }}>
          Dashboard
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '4px' }}>
          FY 2024 · All regions · Updated just now
        </p>
      </div>
      <KPIStrip />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
        <SalesChart />
        <RegionChart />
        <ForecastChart />
        <TopProducts />
      </div>
      <AIPulse />
    </>
  )
}

const pageComponents = {
  'Dashboard':   DashboardPage,
  'Reports':     () => import('./components/ReportsPage').then(m => m.default),
  'Forecast':    () => import('./components/ForecastPage').then(m => m.default),
  'AI Insights': () => import('./components/AIInsightsPage').then(m => m.default),
  'Settings':    () => import('./components/SettingsPage').then(m => m.default),
}

import ReportsPageComp from './components/ReportsPage'
import ForecastPageComp from './components/ForecastPage'
import AIInsightsPageComp from './components/AIInsightsPage'
import SettingsPageComp from './components/SettingsPage'

export default function App() {
  const { data, setData } = useData()
  const [activePage, setActivePage] = useState('Dashboard')

  // No file uploaded yet — show upload screen
  if (!data) {
    return (
      <div style={{ height: '100vh', background: 'var(--ink)' }}>
        <UploadPage />
      </div>
    )
  }

  const pages = {
    'Dashboard':   <DashboardPage />,
    'Reports':     <ReportsPageComp />,
    'Forecast':    <ForecastPageComp />,
    'AI Insights': <AIInsightsPageComp />,
    'Settings':    <SettingsPageComp />,
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '240px 1fr',
      height: '100vh',
      overflow: 'hidden',
    }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main style={{ overflowY: 'auto', padding: '2rem', background: 'var(--ink)' }}>

        {/* Change file button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <button
            onClick={() => setData(null)}
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text-dim)',
              borderRadius: '8px',
              padding: '0.4rem 0.875rem',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-body)',
              cursor: 'pointer',
            }}
          >
            ↑ Change File
          </button>
        </div>

        {pages[activePage]}
      </main>
    </div>
  )
}
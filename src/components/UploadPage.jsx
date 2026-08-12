import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import Papa from 'papaparse'
import { useData } from '../context/DataContext'
import { parseUploadedCSV } from '../utils/parseCSV'

export default function UploadPage() {
  const { setData } = useData()
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState(null)
  const [fileName, setFileName] = useState(null)

  const handleFile = (file) => {
    if (!file || !file.name.endsWith('.csv')) {
      setError('Please upload a .csv file')
      return
    }
    setFileName(file.name)
    setError(null)

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const parsed = parseUploadedCSV(results.data)
          setData(parsed)
        } catch (e) {
          setError('Could not parse CSV. Check the column names match the template.')
          console.error(e)
        }
      },
      error: () => setError('Failed to read file.'),
    })
  }

  const onDrop = useCallback((e) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }, [])

  const onInputChange = (e) => handleFile(e.target.files[0])

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      padding: '2rem',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ width: '100%', maxWidth: '560px', textAlign: 'center' }}
      >
        {/* Logo */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2rem',
          fontWeight: 700,
          letterSpacing: '0.15em',
          color: 'var(--signal)',
          marginBottom: '4px',
        }}>KAELIX</h1>
        <p style={{ fontSize: '0.7rem', letterSpacing: '0.25em', color: 'var(--text-dim)', marginBottom: '2.5rem' }}>
          ANALYTICS
        </p>

        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          color: 'var(--text)',
          marginBottom: '0.5rem',
        }}>
          Upload your sales data to get started
        </p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '2rem' }}>
          Drop a CSV file and the entire dashboard will populate automatically
        </p>

        {/* Drop zone */}
        <label
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            border: `2px dashed ${dragging ? 'var(--signal)' : 'var(--border)'}`,
            borderRadius: '16px',
            padding: '3rem 2rem',
            background: dragging ? 'var(--signal-dim)' : 'var(--surface)',
            cursor: 'pointer',
            transition: 'all 0.2s',
            marginBottom: '1.25rem',
          }}
        >
          <span style={{ fontSize: '2.5rem' }}>📂</span>
          <p style={{ fontSize: '0.95rem', color: 'var(--text)', fontWeight: 500 }}>
            {fileName ? `✓ ${fileName}` : 'Drag & drop your CSV here'}
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>or click to browse</p>
          <input
            type="file"
            accept=".csv"
            onChange={onInputChange}
            style={{ display: 'none' }}
          />
        </label>

        {error && (
          <p style={{ color: 'var(--red)', fontSize: '0.8rem', marginBottom: '1rem' }}>{error}</p>
        )}

        {/* Template download hint */}
        <div style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '10px',
          padding: '1rem',
          textAlign: 'left',
        }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '0.5rem', fontWeight: 500 }}>
            Required CSV columns:
          </p>
          <code style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--signal)',
            lineHeight: 1.8,
            display: 'block',
          }}>
            month, revenue, deals, region, product, units, growth, win_rate
          </code>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            Each row = one sales record. Multiple rows per month/region are aggregated automatically.
          </p>
        </div>
      </motion.div>
    </div>
  )
}
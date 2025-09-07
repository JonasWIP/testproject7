'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [status, setStatus] = useState(null)
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString())

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleString())
    }, 1000)

    // Fetch status
    fetch('/api/status')
      .then(res => res.json())
      .then(data => setStatus(data))
      .catch(err => console.error('Status fetch failed:', err))

    return () => clearInterval(timer)
  }, [])

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>
          ⚡ {'testproject7'.replace('-', ' ').title()}
        </h1>
        
        <p className={styles.description}>
          Welcome to your Next.js application!
        </p>

        <div className={styles.status}>
          ✅ Next.js Server Running
        </div>

        <div className={styles.info}>
          <h3>📊 Project Information</h3>
          <div className={styles.infoGrid}>
            <div><strong>Framework:</strong> Next.js 14</div>
            <div><strong>Container Port:</strong> 3000</div>
            <div><strong>Current Time:</strong> {currentTime}</div>
            <div><strong>Status:</strong> Ready for development</div>
          </div>
        </div>

        <div className={styles.actions}>
          <a href="/api/status" className={styles.button}>
            📡 API Status
          </a>
          <a href="/api/health" className={styles.button}>
            💚 Health Check
          </a>
        </div>

        <div className={styles.info}>
          <h3>🚀 Next Steps</h3>
          <ul className={styles.steps}>
            <li>Edit <code>app/page.tsx</code> to modify this page</li>
            <li>Add new pages in the <code>app/</code> directory</li>
            <li>Create API routes in <code>app/api/</code></li>
            <li>Install additional packages with npm</li>
          </ul>
        </div>
      </main>
    </div>
  )
}

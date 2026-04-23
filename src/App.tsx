import DailyQuote from './components/DailyQuote'
import AppGrid from './components/AppGrid'
import StatsBar from './components/StatsBar'
import { apps, totalQuestions } from './data/apps'

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#0f0f23' }}>
      {/* Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(15, 15, 35, 0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #2a2a5a',
        padding: '0.75rem 1.5rem',
      }}>
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span style={{ fontSize: '1.4rem' }}>{'\u{270D}'}</span>
            <h1 style={{
              margin: 0,
              fontSize: '1.15rem',
              fontWeight: 700,
              color: '#e8e8f0',
              letterSpacing: '0.02em',
            }}>
              Noa&apos;s Study Portal
            </h1>
          </div>
          <div style={{
            fontSize: '0.8rem',
            color: '#6a6a9a',
          }}>
            {apps.length} apps / {totalQuestions.toLocaleString()} Q
          </div>
        </div>
      </header>

      {/* Main */}
      <main style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '2rem 1.5rem 3rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2.5rem',
      }}>
        {/* Daily Quote */}
        <DailyQuote />

        {/* App Grid */}
        <div>
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            color: '#e8e8f0',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}>
            <span style={{ color: '#e74c3c' }}>{'>'}</span>
            学習アプリ一覧
          </h2>
          <AppGrid />
        </div>

        {/* Stats */}
        <StatsBar />
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #2a2a5a',
        padding: '1.5rem',
        textAlign: 'center',
        color: '#6a6a9a',
        fontSize: '0.8rem',
      }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          Built by Ushio Noa {'\u{270D}\u{1F499}'} &mdash; Millennium Science School, Seminar
        </p>
        <p style={{ margin: 0, opacity: 0.6 }}>
          {'\u{00A9}'} 2026 All study apps powered by Vercel
        </p>
      </footer>
    </div>
  )
}

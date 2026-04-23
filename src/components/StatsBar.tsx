import { apps, totalQuestions } from '../data/apps'

export default function StatsBar() {
  const categories = new Set(apps.map(a => a.category))

  return (
    <section style={{
      background: 'linear-gradient(135deg, #1a1a3e 0%, #1e1e3f 100%)',
      border: '1px solid #2a2a5a',
      borderRadius: '1rem',
      padding: '2rem',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: '1.5rem',
        textAlign: 'center',
        marginBottom: '1.5rem',
      }}>
        <div>
          <div style={{
            fontSize: '2rem',
            fontWeight: 800,
            color: '#e74c3c',
            lineHeight: 1.2,
          }}>
            {apps.length}
          </div>
          <div style={{ color: '#a0a0c0', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            アプリ
          </div>
        </div>
        <div>
          <div style={{
            fontSize: '2rem',
            fontWeight: 800,
            color: '#3498db',
            lineHeight: 1.2,
          }}>
            {totalQuestions.toLocaleString()}
          </div>
          <div style={{ color: '#a0a0c0', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            問題数
          </div>
        </div>
        <div>
          <div style={{
            fontSize: '2rem',
            fontWeight: 800,
            color: '#2ecc71',
            lineHeight: 1.2,
          }}>
            {categories.size}
          </div>
          <div style={{ color: '#a0a0c0', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            カテゴリ
          </div>
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        padding: '0.75rem',
        background: 'rgba(231, 76, 60, 0.05)',
        borderRadius: '0.5rem',
        border: '1px solid rgba(231, 76, 60, 0.1)',
      }}>
        <p style={{
          margin: 0,
          color: '#a0a0c0',
          fontSize: '0.9rem',
          lineHeight: 1.6,
        }}>
          毎日コツコツ、セミナー書記と一緒に学ぼう
          <span style={{ marginLeft: '0.25rem' }}>{'\u{270D}\u{1F499}'}</span>
        </p>
      </div>
    </section>
  )
}

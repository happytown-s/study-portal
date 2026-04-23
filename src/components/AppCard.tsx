import type { StudyApp } from '../data/apps'

interface Props {
  app: StudyApp
}

export default function AppCard({ app }: Props) {
  return (
    <div
      style={{
        background: '#1e1e3f',
        border: '1px solid #2a2a5a',
        borderRadius: '0.75rem',
        padding: '1.25rem',
        transition: 'all 0.25s ease',
        cursor: 'default',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = app.accent
        el.style.transform = 'translateY(-2px)'
        el.style.boxShadow = `0 8px 25px rgba(0,0,0,0.3)`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = '#2a2a5a'
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = 'none'
      }}
    >
      {/* Header: icon + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <span style={{ fontSize: '1.75rem', lineHeight: 1 }}>{app.icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{
            margin: 0,
            fontSize: '1rem',
            fontWeight: 700,
            color: '#e8e8f0',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {app.name}
          </h3>
        </div>
      </div>

      {/* Description */}
      <p style={{
        margin: 0,
        fontSize: '0.85rem',
        color: '#a0a0c0',
        lineHeight: 1.5,
        flex: 1,
      }}>
        {app.description}
      </p>

      {/* Question count badge */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        background: 'rgba(231, 76, 60, 0.1)',
        border: '1px solid rgba(231, 76, 60, 0.2)',
        borderRadius: '9999px',
        padding: '0.2rem 0.65rem',
        fontSize: '0.75rem',
        color: '#e74c3c',
        width: 'fit-content',
      }}>
        {app.questions} \u954c
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: app.accent,
            color: '#fff',
            borderRadius: '0.5rem',
            padding: '0.5rem 1.25rem',
            fontSize: '0.85rem',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'opacity 0.2s ease',
            flex: 1,
            textAlign: 'center',
          }}
          onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = '0.85' }}
          onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = '1' }}
        >
          \u958B\u304F
        </a>
        {app.github && (
          <a
            href={app.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid #2a2a5a',
              borderRadius: '0.5rem',
              color: '#a0a0c0',
              textDecoration: 'none',
              fontSize: '1rem',
              transition: 'all 0.2s ease',
            }}
            title="GitHub"
          >
            GH
          </a>
        )}
      </div>
    </div>
  )
}

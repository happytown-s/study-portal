import { useState } from 'react'
import { quotes } from '../data/quotes'

export default function DailyQuote() {
  const [copied, setCopied] = useState(false)
  const dayIndex = Math.floor(Date.now() / 86400000) % quotes.length
  const quote = quotes[dayIndex]

  const handleCopy = async () => {
    const text = `"${quote.text}"\n\u2014 ${quote.character} (${quote.source})\n${quote.translation}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="animate-fade-in-up" style={{
      background: 'linear-gradient(135deg, #1a1a3e 0%, #252550 100%)',
      border: '1px solid #2a2a5a',
      borderRadius: '1rem',
      padding: '2rem',
      maxWidth: '800px',
      margin: '0 auto',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative quote mark */}
      <div style={{
        position: 'absolute',
        top: '-10px',
        left: '10px',
        fontSize: '6rem',
        color: '#e74c3c',
        opacity: 0.15,
        fontFamily: 'Georgia, serif',
        lineHeight: 1,
        pointerEvents: 'none',
      }}>
        &ldquo;
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Category badge */}
        <div style={{
          display: 'inline-block',
          background: 'rgba(231, 76, 60, 0.15)',
          border: '1px solid rgba(231, 76, 60, 0.3)',
          borderRadius: '9999px',
          padding: '0.25rem 0.75rem',
          fontSize: '0.75rem',
          color: '#e74c3c',
          marginBottom: '1rem',
          letterSpacing: '0.05em',
        }}>
          TODAY&apos;S MANGA QUOTE
        </div>

        {/* Japanese quote */}
        <blockquote style={{
          margin: 0,
          padding: 0,
          fontSize: '1.35rem',
          fontWeight: 600,
          lineHeight: 1.8,
          color: '#e8e8f0',
          marginBottom: '1rem',
          letterSpacing: '0.02em',
        }}>
          {quote.text}
        </blockquote>

        {/* Source attribution */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '0.75rem',
          flexWrap: 'wrap',
        }}>
          <span style={{
            color: '#e74c3c',
            fontWeight: 600,
            fontSize: '0.95rem',
          }}>
            {quote.character}
          </span>
          <span style={{ color: '#a0a0c0', fontSize: '0.85rem' }}>
            &mdash; {quote.source}
          </span>
        </div>

        {/* English translation */}
        <p style={{
          margin: 0,
          color: '#6a6a9a',
          fontSize: '0.9rem',
          fontStyle: 'italic',
          lineHeight: 1.6,
        }}>
          {quote.translation}
        </p>

        {/* Share button */}
        <button
          onClick={handleCopy}
          style={{
            marginTop: '1.25rem',
            background: copied ? 'rgba(46, 204, 113, 0.15)' : 'rgba(231, 76, 60, 0.1)',
            border: `1px solid ${copied ? 'rgba(46, 204, 113, 0.3)' : 'rgba(231, 76, 60, 0.2)'}`,
            borderRadius: '0.5rem',
            padding: '0.5rem 1.25rem',
            color: copied ? '#2ecc71' : '#a0a0c0',
            fontSize: '0.85rem',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          {copied ? '\u2713 \u30b3\u30d4\u30fc\u3057\u307e\u3057\u305f' : '\u30af\u30ea\u30c3\u30d7\u30dc\u30fc\u30c9\u306b\u30b3\u30d4\u30fc'}
        </button>
      </div>
    </section>
  )
}

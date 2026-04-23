import { useState, useMemo } from 'react'
import { apps, categoryLabels } from '../data/apps'
import AppCard from './AppCard'

type Category = 'all' | 'it' | 'accounting' | 'language'

const categories: { key: Category; label: string }[] = [
  { key: 'all', label: categoryLabels.all },
  { key: 'it', label: categoryLabels.it },
  { key: 'accounting', label: categoryLabels.accounting },
  { key: 'language', label: categoryLabels.language },
]

export default function AppGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return apps.filter(app => {
      const matchesCategory = activeCategory === 'all' || app.category === activeCategory
      const matchesSearch = search === '' ||
        app.name.toLowerCase().includes(search.toLowerCase()) ||
        app.description.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  return (
    <section>
      {/* Filter bar */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}>
        {/* Search */}
        <input
          type="text"
          placeholder="アプリを検索..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            background: '#1e1e3f',
            border: '1px solid #2a2a5a',
            borderRadius: '0.5rem',
            padding: '0.6rem 1rem',
            color: '#e8e8f0',
            fontSize: '0.9rem',
            outline: 'none',
            width: '100%',
            maxWidth: '400px',
            transition: 'border-color 0.2s ease',
            boxSizing: 'border-box',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#e74c3c' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = '#2a2a5a' }}
        />

        {/* Category buttons */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              style={{
                background: activeCategory === cat.key ? '#e74c3c' : 'transparent',
                border: `1px solid ${activeCategory === cat.key ? '#e74c3c' : '#2a2a5a'}`,
                borderRadius: '9999px',
                padding: '0.4rem 1rem',
                color: activeCategory === cat.key ? '#fff' : '#a0a0c0',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontWeight: activeCategory === cat.key ? 600 : 400,
              }}
            >
              {cat.label}
              <span style={{
                marginLeft: '0.4rem',
                opacity: 0.7,
                fontSize: '0.75rem',
              }}>
                ({cat.key === 'all' ? apps.length : apps.filter(a => a.category === cat.key).length})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1rem',
      }}>
        {filtered.map((app, i) => (
          <div
            key={app.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${i * 0.05}s`, opacity: 0 }}
          >
            <AppCard app={app} />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '3rem 1rem',
          color: '#6a6a9a',
        }}>
          <p style={{ fontSize: '1.1rem', margin: 0 }}>
            一致するアプリがありません
          </p>
        </div>
      )}
    </section>
  )
}

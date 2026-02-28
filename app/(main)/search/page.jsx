'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import AdGrid from '../../../src/components/ads/AdGrid'
import { CATEGORIES } from '../../../src/constants/categories'

const ALL_ADS = [
  { id: '1', title: 'Samsung Galaxy A54 128GB', price: 75000, isNegotiable: true, category: 'mobiles', area: 'Attock City', condition: 'Used', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), views: 124, sellerPhone: '+923001234567' },
  { id: '2', title: 'Toyota Corolla 2018 GLi', price: 3800000, isNegotiable: true, category: 'cars', area: 'Hazro', condition: 'Used', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), views: 340, sellerPhone: '+923001234567' },
  { id: '3', title: 'Honda CD 70 2022', price: 145000, isNegotiable: false, category: 'motorcycles', area: 'Pindigheb', condition: 'Used', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), views: 89, sellerPhone: '+923001234567' },
  { id: '4', title: 'iPhone 13 128GB PTA Approved', price: 185000, isNegotiable: true, category: 'mobiles', area: 'Hasan Abdal', condition: 'Used', image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), views: 210, sellerPhone: '+923001234567' },
  { id: '5', title: 'Haier AC 1.5 Ton Inverter', price: 95000, isNegotiable: true, category: 'electronics', area: 'Fateh Jang', condition: 'Used', image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), views: 156, sellerPhone: '+923001234567' },
  { id: '6', title: 'Suzuki Mehran VX 2019', price: 1450000, isNegotiable: true, category: 'cars', area: 'Jand', condition: 'Used', image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), views: 178, sellerPhone: '+923001234567' },
  { id: '7', title: 'Sofa Set 5 Seater Luxury', price: 45000, isNegotiable: true, category: 'furniture-home', area: 'Attock City', condition: 'Used', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), views: 67, sellerPhone: '+923001234567' },
  { id: '8', title: 'Yamaha YBR 125 2021', price: 210000, isNegotiable: false, category: 'motorcycles', area: 'Hazro', condition: 'Used', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), views: 145, sellerPhone: '+923001234567' },
]

export default function SearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const initialQuery = searchParams.get('q') || ''

  const [query, setQuery] = useState(initialQuery)
  const [activeCategory, setActiveCategory] = useState('all')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [results, setResults] = useState([])

  useEffect(() => {
    let filtered = ALL_ADS

    if (query.trim()) {
      filtered = filtered.filter(ad =>
        ad.title.toLowerCase().includes(query.toLowerCase()) ||
        ad.area.toLowerCase().includes(query.toLowerCase()) ||
        ad.category.toLowerCase().includes(query.toLowerCase())
      )
    }

    if (activeCategory !== 'all') {
      filtered = filtered.filter(ad => ad.category === activeCategory)
    }

    if (minPrice) filtered = filtered.filter(ad => ad.price >= Number(minPrice))
    if (maxPrice) filtered = filtered.filter(ad => ad.price <= Number(maxPrice))

    setResults(filtered)
  }, [query, activeCategory, minPrice, maxPrice])

  const handleSearch = (e) => {
    e.preventDefault()
    router.push(`/search?q=${encodeURIComponent(query)}`)
  }

  const clearFilters = () => {
    setActiveCategory('all')
    setMinPrice('')
    setMaxPrice('')
  }

  const hasFilters = activeCategory !== 'all' || minPrice || maxPrice

  return (
    <div className="page-container" style={{ paddingTop: '24px', paddingBottom: '48px' }}>

      {/* Search Bar */}
      <form onSubmit={handleSearch} style={{ marginBottom: '24px' }}>
        <div style={{
          display: 'flex',
          background: 'white',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-md)',
          border: '1.5px solid var(--border-light)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', paddingLeft: '16px', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </div>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder='Search in Attock...'
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              padding: '16px 12px',
              fontSize: '15px',
              fontFamily: 'DM Sans, sans-serif',
              background: 'transparent',
            }}
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} style={{
              background: 'none', border: 'none', padding: '0 12px',
              cursor: 'pointer', color: 'var(--text-muted)',
            }}>
              <X size={16} />
            </button>
          )}
          <button type="submit" style={{
            background: 'var(--brand-primary)',
            border: 'none',
            padding: '0 24px',
            color: 'white',
            fontSize: '14px',
            fontWeight: '600',
            fontFamily: 'DM Sans, sans-serif',
            cursor: 'pointer',
          }}>Search</button>
        </div>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '24px', alignItems: 'start' }}>

        {/* Filters Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'sticky', top: '80px' }}>

          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '20px',
            border: '1px solid var(--border-light)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '15px', margin: 0 }}>Filters</h3>
              {hasFilters && (
                <button onClick={clearFilters} style={{
                  background: 'none', border: 'none',
                  color: 'var(--brand-primary)', fontSize: '12px',
                  fontFamily: 'DM Sans, sans-serif', cursor: 'pointer', fontWeight: '600',
                }}>Clear All</button>
              )}
            </div>

            {/* Category Filter */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', textTransform: 'uppercase', marginBottom: '10px' }}>
                Category
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <button
                  onClick={() => setActiveCategory('all')}
                  style={{
                    padding: '8px 12px', borderRadius: '10px', border: 'none', textAlign: 'left',
                    background: activeCategory === 'all' ? 'var(--brand-light)' : 'transparent',
                    color: activeCategory === 'all' ? 'var(--brand-primary)' : 'var(--text-secondary)',
                    fontSize: '13px', fontWeight: activeCategory === 'all' ? '600' : '400',
                    fontFamily: 'DM Sans, sans-serif', cursor: 'pointer',
                  }}
                >All Categories</button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    style={{
                      padding: '8px 12px', borderRadius: '10px', border: 'none', textAlign: 'left',
                      background: activeCategory === cat.id ? 'var(--brand-light)' : 'transparent',
                      color: activeCategory === cat.id ? 'var(--brand-primary)' : 'var(--text-secondary)',
                      fontSize: '13px', fontWeight: activeCategory === cat.id ? '600' : '400',
                      fontFamily: 'DM Sans, sans-serif', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: '8px',
                    }}
                  >
                    <span style={{ fontSize: '16px' }}>{cat.icon}</span>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', textTransform: 'uppercase', marginBottom: '10px' }}>
                Price Range (Rs)
              </h4>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="number"
                  value={minPrice}
                  onChange={e => setMinPrice(e.target.value)}
                  placeholder="Min"
                  className="input-field"
                  style={{ fontSize: '12px', padding: '8px 10px' }}
                />
                <input
                  type="number"
                  value={maxPrice}
                  onChange={e => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  className="input-field"
                  style={{ fontSize: '12px', padding: '8px 10px' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: '16px', flexWrap: 'wrap', gap: '8px',
          }}>
            <p style={{ fontSize: '14px', fontFamily: 'DM Sans, sans-serif', color: 'var(--text-secondary)', margin: 0 }}>
              {query ? (
                <><strong style={{ color: 'var(--text-primary)' }}>{results.length}</strong> results for "<strong style={{ color: 'var(--brand-primary)' }}>{query}</strong>"</>
              ) : (
                <><strong style={{ color: 'var(--text-primary)' }}>{results.length}</strong> ads in Attock</>
              )}
            </p>
          </div>
          <AdGrid ads={results} cols={3} />
        </div>
      </div>
    </div>
  )
}
'use client'

import { useParams } from 'next/navigation'
import { getCategoryBySlug } from '../../../../src/constants/categories'
import AdGrid from '../../../../src/components/ads/AdGrid'
import AdBannerSlot from '../../../../src/components/home/AdBannerSlot'

const DUMMY_ADS = [
  { id: '1', title: 'Samsung Galaxy A54 128GB', price: 75000, isNegotiable: true, category: 'mobiles', area: 'Attock City', condition: 'Used', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), views: 124, sellerPhone: '+923001234567' },
  { id: '2', title: 'Toyota Corolla 2018 GLi Auto', price: 3800000, isNegotiable: true, category: 'cars', area: 'Hazro', condition: 'Used', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), views: 340, sellerPhone: '+923001234567' },
  { id: '3', title: 'Honda CD 70 2022 Model', price: 145000, isNegotiable: false, category: 'motorcycles', area: 'Pindigheb', condition: 'Used', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), views: 89, sellerPhone: '+923001234567' },
  { id: '4', title: 'iPhone 13 128GB PTA', price: 185000, isNegotiable: true, category: 'mobiles', area: 'Hasan Abdal', condition: 'Used', image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), views: 210, sellerPhone: '+923001234567' },
  { id: '5', title: 'Haier AC 1.5 Ton Inverter', price: 95000, isNegotiable: true, category: 'electronics', area: 'Fateh Jang', condition: 'Used', image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), views: 156, sellerPhone: '+923001234567' },
  { id: '6', title: 'Suzuki Mehran VX 2019', price: 1450000, isNegotiable: true, category: 'cars', area: 'Jand', condition: 'Used', image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), views: 178, sellerPhone: '+923001234567' },
  { id: '7', title: 'Sofa Set 5 Seater', price: 45000, isNegotiable: true, category: 'furniture-home', area: 'Attock City', condition: 'Used', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), views: 67, sellerPhone: '+923001234567' },
  { id: '8', title: 'Yamaha YBR 125 2021', price: 210000, isNegotiable: false, category: 'motorcycles', area: 'Hazro', condition: 'Used', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), views: 145, sellerPhone: '+923001234567' },
]

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
]

export default function CategoryPage() {
  const { slug } = useParams()
  const category = getCategoryBySlug(slug)

  const ads = DUMMY_ADS.filter(ad => !slug || ad.category === slug || slug === 'others')

  return (
    <div className="page-container" style={{ paddingTop: '24px', paddingBottom: '48px' }}>

      {/* Header */}
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '24px',
        marginBottom: '24px',
        border: '1px solid var(--border-light)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: 'var(--brand-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '28px',
          }}>
            {category?.icon || '📦'}
          </div>
          <div>
            <h1 style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '22px',
              fontWeight: '800',
              margin: 0,
              color: 'var(--text-primary)',
            }}>
              {category?.name || 'All Ads'}
            </h1>
            <p style={{
              fontSize: '13px',
              color: 'var(--text-muted)',
              fontFamily: 'DM Sans, sans-serif',
              margin: '4px 0 0',
            }}>
              {ads.length} ads in Attock
            </p>
          </div>
        </div>

        <select
          defaultValue="newest"
          className="input-field"
          style={{ width: 'auto', minWidth: '180px' }}
        >
          {SORT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Subcategories */}
      {category?.subcategories?.length > 0 && (
        <div style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}>
          <button style={{
            padding: '6px 16px',
            borderRadius: '20px',
            border: '1.5px solid var(--brand-primary)',
            background: 'var(--brand-primary)',
            color: 'white',
            fontSize: '12px',
            fontWeight: '600',
            fontFamily: 'DM Sans, sans-serif',
            cursor: 'pointer',
          }}>All</button>
          {category.subcategories.map(sub => (
            <button key={sub} style={{
              padding: '6px 16px',
              borderRadius: '20px',
              border: '1.5px solid var(--border-default)',
              background: 'white',
              color: 'var(--text-secondary)',
              fontSize: '12px',
              fontWeight: '500',
              fontFamily: 'DM Sans, sans-serif',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--brand-primary)'
                e.currentTarget.style.color = 'var(--brand-primary)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border-default)'
                e.currentTarget.style.color = 'var(--text-secondary)'
              }}
            >{sub}</button>
          ))}
        </div>
      )}

      <AdBannerSlot type="leaderboard" />

      <div style={{ marginTop: '20px' }}>
        <AdGrid ads={ads.length > 0 ? ads : DUMMY_ADS} cols={4} />
      </div>
    </div>
  )
}
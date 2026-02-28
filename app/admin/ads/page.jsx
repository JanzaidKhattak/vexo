'use client'

import { useState } from 'react'
import { CheckCircle, XCircle, Eye, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { formatPrice } from '../../../src/utils/formatPrice'
import { timeAgo } from '../../../src/utils/formatDate'

const INITIAL_ADS = [
  { id: '1', title: 'Samsung Galaxy A54', category: 'Mobiles', price: 75000, user: 'Ahmed Khan', phone: '+923001234567', area: 'Attock City', status: 'pending', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=80&h=60&fit=crop', time: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
  { id: '2', title: 'Toyota Corolla 2018', category: 'Cars', price: 3800000, user: 'Ali Hassan', phone: '+923011234567', area: 'Hazro', status: 'approved', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=80&h=60&fit=crop', time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: '3', title: 'Honda CD 70', category: 'Motorcycles', price: 145000, user: 'Usman Shah', phone: '+923021234567', area: 'Pindigheb', status: 'rejected', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&h=60&fit=crop', time: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
  { id: '4', title: 'Haier AC 1.5 Ton', category: 'Electronics', price: 72000, user: 'Bilal Malik', phone: '+923031234567', area: 'Fateh Jang', status: 'pending', image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=80&h=60&fit=crop', time: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() },
  { id: '5', title: 'iPhone 13 128GB', category: 'Mobiles', price: 185000, user: 'Tariq Mehmood', phone: '+923041234567', area: 'Hasan Abdal', status: 'pending', image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=80&h=60&fit=crop', time: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() },
]

const STATUS_FILTERS = ['all', 'pending', 'approved', 'rejected']

export default function AdminAdsPage() {
  const [ads, setAds] = useState(INITIAL_ADS)
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState([])

  const filtered = filter === 'all' ? ads : ads.filter(a => a.status === filter)

  const updateStatus = (id, status) => {
    setAds(prev => prev.map(a => a.id === id ? { ...a, status } : a))
    toast.success(`Ad ${status}!`)
  }

  const deleteAd = (id) => {
    setAds(prev => prev.filter(a => a.id !== id))
    toast.success('Ad deleted')
  }

  const bulkApprove = () => {
    setAds(prev => prev.map(a => selected.includes(a.id) ? { ...a, status: 'approved' } : a))
    toast.success(`${selected.length} ads approved!`)
    setSelected([])
  }

  const toggleSelect = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const statusStyles = {
    pending:  { bg: '#FEF3C7', color: '#D97706' },
    approved: { bg: '#D1FAE5', color: '#059669' },
    rejected: { bg: '#FEE2E2', color: '#DC2626' },
  }

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: '800', margin: 0 }}>Manage Ads</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginTop: '4px' }}>
            {ads.filter(a => a.status === 'pending').length} pending review
          </p>
        </div>
        {selected.length > 0 && (
          <button onClick={bulkApprove} className="btn-primary" style={{ fontSize: '13px' }}>
            <CheckCircle size={15} /> Approve Selected ({selected.length})
          </button>
        )}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {STATUS_FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: `1.5px solid ${filter === f ? 'var(--brand-primary)' : 'var(--border-default)'}`,
              background: filter === f ? 'var(--brand-primary)' : 'white',
              color: filter === f ? 'white' : 'var(--text-secondary)',
              fontSize: '12px',
              fontWeight: '600',
              fontFamily: 'DM Sans, sans-serif',
              cursor: 'pointer',
              transition: 'all 0.2s',
              textTransform: 'capitalize',
            }}
          >
            {f} {f !== 'all' && `(${ads.filter(a => a.status === f).length})`}
          </button>
        ))}
      </div>

      {/* Ads List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filtered.map((ad) => {
          const s = statusStyles[ad.status]
          const isSelected = selected.includes(ad.id)
          return (
            <div
              key={ad.id}
              className="card"
              style={{
                padding: '16px',
                display: 'flex',
                gap: '16px',
                alignItems: 'center',
                borderLeft: isSelected ? '3px solid var(--brand-primary)' : '3px solid transparent',
              }}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggleSelect(ad.id)}
                style={{ width: '16px', height: '16px', cursor: 'pointer', flexShrink: 0 }}
              />
              <img src={ad.image} alt="" style={{ width: '72px', height: '54px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }} />

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: '600', margin: 0 }}>{ad.title}</h3>
                  <span style={{
                    padding: '2px 8px', borderRadius: '20px',
                    fontSize: '10px', fontWeight: '600',
                    background: s.bg, color: s.color,
                    fontFamily: 'DM Sans, sans-serif',
                  }}>{ad.status}</span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
                  {ad.category} • {ad.area} • {ad.user} • {ad.phone} • {timeAgo(ad.time)}
                </div>
                <div style={{ fontSize: '15px', fontWeight: '800', color: 'var(--brand-primary)', fontFamily: 'Syne, sans-serif', marginTop: '4px' }}>
                  {formatPrice(ad.price)}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                <a href={`/ads/${ad.id}`} target="_blank" rel="noreferrer" style={{
                  width: '34px', height: '34px', borderRadius: '10px',
                  background: 'var(--bg-secondary)', border: '1px solid var(--border-default)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-secondary)', textDecoration: 'none', transition: 'all 0.2s',
                }}>
                  <Eye size={15} />
                </a>
                {ad.status !== 'approved' && (
                  <button onClick={() => updateStatus(ad.id, 'approved')} style={{
                    width: '34px', height: '34px', borderRadius: '10px',
                    background: '#D1FAE5', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#059669', transition: 'all 0.2s',
                  }}>
                    <CheckCircle size={15} />
                  </button>
                )}
                {ad.status !== 'rejected' && (
                  <button onClick={() => updateStatus(ad.id, 'rejected')} style={{
                    width: '34px', height: '34px', borderRadius: '10px',
                    background: '#FEE2E2', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#DC2626', transition: 'all 0.2s',
                  }}>
                    <XCircle size={15} />
                  </button>
                )}
                <button onClick={() => deleteAd(ad.id)} style={{
                  width: '34px', height: '34px', borderRadius: '10px',
                  background: '#FEE2E2', border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#DC2626', transition: 'all 0.2s',
                }}>
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
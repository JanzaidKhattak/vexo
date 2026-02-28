'use client'

import { Users, ClipboardList, Flag, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react'
import { timeAgo } from '../../src/utils/formatDate'
import { formatPrice } from '../../src/utils/formatPrice'

const STATS = [
  { label: 'Total Users', value: '1,248', change: '+12 today', icon: <Users size={20} />, color: '#3B82F6' },
  { label: 'Total Ads', value: '534', change: '+8 today', icon: <ClipboardList size={20} />, color: '#10B981' },
  { label: 'Pending Review', value: '14', change: 'Needs attention', icon: <Clock size={20} />, color: '#F59E0B' },
  { label: 'Reports', value: '3', change: '2 unresolved', icon: <Flag size={20} />, color: '#EF4444' },
]

const RECENT_ADS = [
  { id: '1', title: 'Samsung Galaxy A54', category: 'Mobiles', price: 75000, user: 'Ahmed Khan', status: 'pending', time: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
  { id: '2', title: 'Toyota Corolla 2018', category: 'Cars', price: 3800000, user: 'Ali Hassan', status: 'approved', time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: '3', title: 'Honda CD 70', category: 'Motorcycles', price: 145000, user: 'Usman Shah', status: 'rejected', time: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
  { id: '4', title: 'Haier AC 1.5 Ton', category: 'Electronics', price: 72000, user: 'Bilal Malik', status: 'pending', time: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() },
]

const statusStyles = {
  pending:  { bg: '#FEF3C7', color: '#D97706', label: 'Pending' },
  approved: { bg: '#D1FAE5', color: '#059669', label: 'Approved' },
  rejected: { bg: '#FEE2E2', color: '#DC2626', label: 'Rejected' },
}

export default function AdminDashboard() {
  return (
    <div style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: '800', margin: 0 }}>
          Dashboard
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginTop: '4px' }}>
          Welcome back, Admin 👋
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '32px',
      }}>
        {STATS.map((stat) => (
          <div key={stat.label} className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{
                width: '40px', height: '40px',
                background: stat.color + '18',
                borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: stat.color,
              }}>{stat.icon}</div>
            </div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '26px', fontWeight: '800', color: 'var(--text-primary)' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif' }}>
              {stat.label}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginTop: '4px' }}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Ads */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', margin: 0 }}>Recent Ads</h2>
          <a href="/admin/ads" style={{
            fontSize: '13px', fontWeight: '600',
            color: 'var(--brand-primary)', textDecoration: 'none',
            fontFamily: 'DM Sans, sans-serif',
          }}>View All →</a>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                {['Ad Title', 'Category', 'Price', 'User', 'Status', 'Time'].map(h => (
                  <th key={h} style={{
                    padding: '10px 12px', textAlign: 'left',
                    fontSize: '11px', fontWeight: '700',
                    color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif',
                    textTransform: 'uppercase', letterSpacing: '0.5px',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECENT_ADS.map((ad) => {
                const s = statusStyles[ad.status]
                return (
                  <tr key={ad.id} style={{ borderBottom: '1px solid var(--border-light)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-secondary)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px', fontSize: '13px', fontWeight: '600', fontFamily: 'DM Sans, sans-serif', color: 'var(--text-primary)' }}>
                      {ad.title}
                    </td>
                    <td style={{ padding: '12px', fontSize: '12px', fontFamily: 'DM Sans, sans-serif', color: 'var(--text-muted)' }}>
                      {ad.category}
                    </td>
                    <td style={{ padding: '12px', fontSize: '13px', fontWeight: '700', fontFamily: 'Syne, sans-serif', color: 'var(--brand-primary)' }}>
                      {formatPrice(ad.price)}
                    </td>
                    <td style={{ padding: '12px', fontSize: '12px', fontFamily: 'DM Sans, sans-serif', color: 'var(--text-secondary)' }}>
                      {ad.user}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center',
                        padding: '3px 10px', borderRadius: '20px',
                        fontSize: '11px', fontWeight: '600',
                        background: s.bg, color: s.color,
                        fontFamily: 'DM Sans, sans-serif',
                      }}>{s.label}</span>
                    </td>
                    <td style={{ padding: '12px', fontSize: '11px', fontFamily: 'DM Sans, sans-serif', color: 'var(--text-muted)' }}>
                      {timeAgo(ad.time)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
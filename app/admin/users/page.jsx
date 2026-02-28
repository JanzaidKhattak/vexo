'use client'

import { useState } from 'react'
import { Ban, Eye } from 'lucide-react'
import toast from 'react-hot-toast'
import { formatDate } from '../../../src/utils/formatDate'

const INITIAL_USERS = [
  { id: '1', name: 'Ahmed Khan', phone: '+923001234567', area: 'Attock City', ads: 3, joinedAt: '2024-01-15', status: 'active', isVerified: true },
  { id: '2', name: 'Ali Hassan', phone: '+923011234567', area: 'Hazro', ads: 7, joinedAt: '2024-02-20', status: 'active', isVerified: true },
  { id: '3', name: 'Usman Shah', phone: '+923021234567', area: 'Pindigheb', ads: 1, joinedAt: '2024-03-10', status: 'banned', isVerified: false },
  { id: '4', name: 'Bilal Malik', phone: '+923031234567', area: 'Fateh Jang', ads: 2, joinedAt: '2024-04-05', status: 'active', isVerified: true },
  { id: '5', name: 'Tariq Mehmood', phone: '+923041234567', area: 'Hasan Abdal', ads: 5, joinedAt: '2024-05-12', status: 'active', isVerified: false },
]

export default function AdminUsersPage() {
  const [users, setUsers] = useState(INITIAL_USERS)
  const [search, setSearch] = useState('')

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.phone.includes(search)
  )

  const toggleBan = (id) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const newStatus = u.status === 'banned' ? 'active' : 'banned'
        toast.success(`User ${newStatus === 'banned' ? 'banned' : 'unbanned'}!`)
        return { ...u, status: newStatus }
      }
      return u
    }))
  }

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: '800', margin: 0 }}>Users</h1>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginTop: '4px' }}>
          {users.length} total users
        </p>
      </div>

      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search by name or phone..."
        className="input-field"
        style={{ maxWidth: '360px', marginBottom: '20px' }}
      />

      <div className="card" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: 'var(--bg-secondary)' }}>
            <tr>
              {['User', 'Phone', 'Area', 'Ads', 'Joined', 'Status', 'Actions'].map(h => (
                <th key={h} style={{
                  padding: '12px 16px', textAlign: 'left',
                  fontSize: '11px', fontWeight: '700',
                  color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif',
                  textTransform: 'uppercase', letterSpacing: '0.5px',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid var(--border-light)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-secondary)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '10px',
                      background: 'var(--brand-primary)', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontFamily: 'Syne, sans-serif',
                      fontWeight: '700', fontSize: '14px', flexShrink: 0,
                    }}>{user.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: '600', fontFamily: 'DM Sans, sans-serif', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {user.name}
                        {user.isVerified && <span style={{ color: 'var(--info)', fontSize: '12px' }}>✓</span>}
                      </div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '14px 16px', fontSize: '12px', fontFamily: 'DM Sans, sans-serif', color: 'var(--text-secondary)' }}>{user.phone}</td>
                <td style={{ padding: '14px 16px', fontSize: '12px', fontFamily: 'DM Sans, sans-serif', color: 'var(--text-secondary)' }}>{user.area}</td>
                <td style={{ padding: '14px 16px', fontSize: '13px', fontWeight: '700', fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>{user.ads}</td>
                <td style={{ padding: '14px 16px', fontSize: '12px', fontFamily: 'DM Sans, sans-serif', color: 'var(--text-muted)' }}>{formatDate(user.joinedAt)}</td>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{
                    padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
                    background: user.status === 'active' ? '#D1FAE5' : '#FEE2E2',
                    color: user.status === 'active' ? '#059669' : '#DC2626',
                    fontFamily: 'DM Sans, sans-serif',
                  }}>{user.status}</span>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => toggleBan(user.id)} style={{
                      padding: '6px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                      background: user.status === 'banned' ? '#D1FAE5' : '#FEE2E2',
                      color: user.status === 'banned' ? '#059669' : '#DC2626',
                      fontSize: '12px', fontWeight: '600', fontFamily: 'DM Sans, sans-serif',
                      display: 'flex', alignItems: 'center', gap: '4px',
                    }}>
                      <Ban size={13} />
                      {user.status === 'banned' ? 'Unban' : 'Ban'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
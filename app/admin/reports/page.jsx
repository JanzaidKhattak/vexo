'use client'

import { useState } from 'react'
import { CheckCircle, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { timeAgo } from '../../../src/utils/formatDate'

const INITIAL_REPORTS = [
  { id: '1', adTitle: 'Samsung Galaxy A54', reportedBy: 'Ali Hassan', reason: 'Fraud / Scam', details: 'Seller is asking for advance payment', status: 'pending', time: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), adId: '1' },
  { id: '2', adTitle: 'iPhone 13 128GB', reportedBy: 'Usman Shah', reason: 'Fake price', details: 'Price is way too low, seems fake', status: 'pending', time: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), adId: '6' },
  { id: '3', adTitle: 'Honda CD 70', reportedBy: 'Bilal Malik', reason: 'Duplicate ad', details: 'Same ad posted multiple times', status: 'resolved', time: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), adId: '3' },
]

export default function AdminReportsPage() {
  const [reports, setReports] = useState(INITIAL_REPORTS)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? reports : reports.filter(r => r.status === filter)

  const resolve = (id) => {
    setReports(prev => prev.map(r => r.id === id ? { ...r, status: 'resolved' } : r))
    toast.success('Report resolved!')
  }

  const dismiss = (id) => {
    setReports(prev => prev.filter(r => r.id !== id))
    toast.success('Report dismissed')
  }

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: '800', margin: 0 }}>Reports</h1>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginTop: '4px' }}>
          {reports.filter(r => r.status === 'pending').length} unresolved reports
        </p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {['all', 'pending', 'resolved'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '8px 16px', borderRadius: '20px',
            border: `1.5px solid ${filter === f ? 'var(--brand-primary)' : 'var(--border-default)'}`,
            background: filter === f ? 'var(--brand-primary)' : 'white',
            color: filter === f ? 'white' : 'var(--text-secondary)',
            fontSize: '12px', fontWeight: '600',
            fontFamily: 'DM Sans, sans-serif', cursor: 'pointer',
            textTransform: 'capitalize',
          }}>{f} {f !== 'all' && `(${reports.filter(r => r.status === f).length})`}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filtered.map((report) => (
          <div key={report.id} className="card" style={{
            padding: '20px',
            borderLeft: `3px solid ${report.status === 'pending' ? 'var(--danger)' : 'var(--success)'}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '14px', fontWeight: '700', fontFamily: 'DM Sans, sans-serif' }}>
                    🚩 {report.reason}
                  </span>
                  <span style={{
                    padding: '2px 8px', borderRadius: '20px', fontSize: '10px', fontWeight: '600',
                    background: report.status === 'pending' ? '#FEE2E2' : '#D1FAE5',
                    color: report.status === 'pending' ? '#DC2626' : '#059669',
                    fontFamily: 'DM Sans, sans-serif',
                  }}>{report.status}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif', margin: '0 0 8px' }}>
                  Ad: <strong>{report.adTitle}</strong> — Reported by: {report.reportedBy}
                </p>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', margin: '0 0 8px', fontStyle: 'italic' }}>
                  "{report.details}"
                </p>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
                  {timeAgo(report.time)}
                </span>
              </div>

              {report.status === 'pending' && (
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  <button onClick={() => resolve(report.id)} style={{
                    padding: '8px 14px', borderRadius: '10px', border: 'none',
                    background: '#D1FAE5', color: '#059669', cursor: 'pointer',
                    fontSize: '12px', fontWeight: '600', fontFamily: 'DM Sans, sans-serif',
                    display: 'flex', alignItems: 'center', gap: '4px',
                  }}>
                    <CheckCircle size={13} /> Resolve
                  </button>
                  <button onClick={() => dismiss(report.id)} style={{
                    padding: '8px 14px', borderRadius: '10px', border: 'none',
                    background: '#FEE2E2', color: '#DC2626', cursor: 'pointer',
                    fontSize: '12px', fontWeight: '600', fontFamily: 'DM Sans, sans-serif',
                    display: 'flex', alignItems: 'center', gap: '4px',
                  }}>
                    <Trash2 size={13} /> Dismiss
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
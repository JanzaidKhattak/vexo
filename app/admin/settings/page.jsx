'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'

export default function AdminSettingsPage() {
  const [whatsapp, setWhatsapp] = useState('923001234567')
  const [siteName, setSiteName] = useState('VEXO')
  const [maxAdsPerUser, setMaxAdsPerUser] = useState('5')
  const [autoApprove, setAutoApprove] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    toast.success('Settings saved!')
    setSaving(false)
  }

  return (
    <div style={{ padding: '32px', maxWidth: '600px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: '800', margin: 0 }}>Settings</h1>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginTop: '4px' }}>
          VEXO platform settings
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* WhatsApp Support Number */}
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', marginBottom: '16px' }}>
            💬 Support WhatsApp Number
          </h3>
          <label style={{ fontSize: '13px', fontWeight: '600', fontFamily: 'DM Sans, sans-serif', display: 'block', marginBottom: '8px' }}>
            WhatsApp Number (with country code, no +)
          </label>
          <input
            value={whatsapp}
            onChange={e => setWhatsapp(e.target.value)}
            placeholder="923001234567"
            className="input-field"
          />
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginTop: '6px' }}>
            Users is number pe directly WhatsApp pe contact kar sakte hain
          </p>
        </div>

        {/* General Settings */}
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', marginBottom: '16px' }}>
            ⚙️ General Settings
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: '600', fontFamily: 'DM Sans, sans-serif', display: 'block', marginBottom: '8px' }}>
                Site Name
              </label>
              <input value={siteName} onChange={e => setSiteName(e.target.value)} className="input-field" />
            </div>

            <div>
              <label style={{ fontSize: '13px', fontWeight: '600', fontFamily: 'DM Sans, sans-serif', display: 'block', marginBottom: '8px' }}>
                Max Ads Per User
              </label>
              <input
                type="number"
                value={maxAdsPerUser}
                onChange={e => setMaxAdsPerUser(e.target.value)}
                className="input-field"
                min="1"
                max="50"
              />
            </div>

            <label style={{
              display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer',
              padding: '14px 16px', borderRadius: '12px',
              border: `1.5px solid ${autoApprove ? 'var(--brand-primary)' : 'var(--border-default)'}`,
              background: autoApprove ? 'var(--brand-light)' : 'white',
              transition: 'all 0.2s',
            }}>
              <div
                onClick={() => setAutoApprove(!autoApprove)}
                style={{
                  width: '44px', height: '24px', borderRadius: '12px',
                  background: autoApprove ? 'var(--brand-primary)' : '#D1D5DB',
                  position: 'relative', cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0,
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '2px',
                  left: autoApprove ? '22px' : '2px',
                  width: '20px', height: '20px',
                  borderRadius: '50%', background: 'white',
                  transition: 'left 0.2s',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                }} />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: '600', fontFamily: 'DM Sans, sans-serif', color: 'var(--text-primary)' }}>
                  Auto-approve trusted users
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
                  Jo users already approve ho chuke hain unke ads auto-approve honge
                </div>
              </div>
            </label>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary"
          style={{ alignSelf: 'flex-start', padding: '12px 28px' }}
        >
          {saving ? '⏳ Saving...' : '✅ Save Settings'}
        </button>
      </div>
    </div>
  )
}
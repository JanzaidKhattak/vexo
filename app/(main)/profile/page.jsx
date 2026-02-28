'use client'

import { useState, useRef } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { User, Camera, MapPin, Phone, Bell, ClipboardList, LogOut, Shield, Check } from 'lucide-react'
import toast from 'react-hot-toast'
import { ATTOCK_AREAS } from '../../../src/constants/attockAreas'
import { formatDate, timeAgo } from '../../../src/utils/formatDate'
import { formatPrice } from '../../../src/utils/formatPrice'
import Badge from '../../../src/components/ui/Badge'

const DUMMY_USER = {
  id: '1',
  name: 'Ahmed Khan',
  phone: '+923001234567',
  area: 'Attock City',
  avatar: null,
  isVerified: true,
  memberSince: '2024-01-15',
  totalAds: 3,
}

const DUMMY_ADS = [
  {
    id: '2',
    title: 'Toyota Corolla 2018 — 1.6 GLi',
    price: 3800000,
    category: 'cars',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=200&h=150&fit=crop',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    views: 340,
  },
  {
    id: '1',
    title: 'Samsung Galaxy A54',
    price: 75000,
    category: 'mobiles',
    status: 'pending',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=200&h=150&fit=crop',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    views: 124,
  },
  {
    id: '3',
    title: 'Honda CD 70 2022',
    price: 145000,
    category: 'motorcycles',
    status: 'rejected',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=150&fit=crop',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    views: 89,
    rejectionReason: 'Inappropriate content',
  },
]

const DUMMY_NOTIFICATIONS = [
  {
    id: '1',
    type: 'approved',
    title: 'Ad Approved! 🎉',
    message: 'Aapka ad "Toyota Corolla 2018" approve ho gaya aur ab live hai.',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    adId: '2',
  },
  {
    id: '2',
    type: 'pending',
    title: 'Ad Submitted',
    message: 'Aapka ad "Samsung Galaxy A54" submit ho gaya. 24 ghante mein review hoga.',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    isRead: true,
    adId: '1',
  },
  {
    id: '3',
    type: 'rejected',
    title: 'Ad Rejected',
    message: 'Aapka ad "Honda CD 70 2022" reject ho gaya. Reason: Inappropriate content.',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    isRead: true,
    adId: '3',
  },
]

const TABS = [
  { id: 'profile', label: 'My Profile', icon: <User size={16} /> },
  { id: 'ads', label: 'My Ads', icon: <ClipboardList size={16} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
]

export default function ProfilePage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const activeTab = searchParams.get('tab') || 'profile'
  const fileRef = useRef()

  const [user, setUser] = useState(DUMMY_USER)
  const [name, setName] = useState(DUMMY_USER.name)
  const [area, setArea] = useState(DUMMY_USER.area)
  const [saving, setSaving] = useState(false)
  const [notifications, setNotifications] = useState(DUMMY_NOTIFICATIONS)

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setUser(u => ({ ...u, name, area }))
    toast.success('Profile updated!')
    setSaving(false)
  }

  const handleMarkRead = (id) => {
    setNotifications(n => n.map(notif =>
      notif.id === id ? { ...notif, isRead: true } : notif
    ))
  }

  const handleMarkAllRead = () => {
    setNotifications(n => n.map(notif => ({ ...notif, isRead: true })))
  }

  const unreadCount = notifications.filter(n => !n.isRead).length

  const notifColors = {
    approved: { bg: '#D1FAE5', color: '#059669', icon: '✅' },
    rejected: { bg: '#FEE2E2', color: '#DC2626', icon: '❌' },
    pending:  { bg: '#FEF3C7', color: '#D97706', icon: '⏳' },
  }

  return (
    <div className="page-container" style={{ paddingTop: '24px', paddingBottom: '48px' }}>

      {/* Profile Header */}
      <div className="card" style={{
        padding: '28px',
        marginBottom: '24px',
        background: '#111827',
        color: 'white',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          {/* Avatar */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '20px',
              background: 'var(--brand-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontFamily: 'Inter, sans-serif',
              fontWeight: '800',
              color: 'white',
              overflow: 'hidden',
              border: '3px solid rgba(255,255,255,0.2)',
            }}>
              {user.avatar
                ? <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : user.name.charAt(0)
              }
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              style={{
                position: 'absolute',
                bottom: '-4px',
                right: '-4px',
                width: '26px',
                height: '26px',
                background: 'var(--brand-primary)',
                border: '2px solid white',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Camera size={12} color="white" />
            </button>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} />
          </div>

          {/* Info */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <h2 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: '20px',
                fontWeight: '800',
                color: 'white',
                margin: 0,
              }}>{user.name}</h2>
              {user.isVerified && (
                <span style={{
                  background: 'rgba(16,185,129,0.2)',
                  border: '1px solid rgba(16,185,129,0.4)',
                  borderRadius: '6px',
                  padding: '2px 8px',
                  fontSize: '11px',
                  color: '#6EE7B7',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}>
                  <Check size={10} /> Verified
                </span>
              )}
            </div>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              {[
                { icon: <Phone size={12} />, text: user.phone },
                { icon: <MapPin size={12} />, text: user.area + ', Attock' },
                { icon: <Shield size={12} />, text: 'Member since ' + new Date(user.memberSince).getFullYear() },
              ].map((item, i) => (
                <span key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.6)',
                  fontFamily: 'DM Sans, sans-serif',
                }}>
                  {item.icon} {item.text}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '20px' }}>
            {[
              { label: 'Total Ads', value: user.totalAds },
              { label: 'Active', value: DUMMY_ADS.filter(a => a.status === 'active').length },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: '800', color: 'white' }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans, sans-serif' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        gap: '4px',
        background: 'white',
        borderRadius: '16px',
        padding: '6px',
        marginBottom: '24px',
        border: '1px solid var(--border-light)',
        boxShadow: 'var(--shadow-sm)',
      }}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => router.push(`/profile?tab=${tab.id}`)}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '10px 16px',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === tab.id ? 'var(--brand-primary)' : 'transparent',
              color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
              fontSize: '13px',
              fontWeight: activeTab === tab.id ? '600' : '400',
              fontFamily: 'DM Sans, sans-serif',
              cursor: 'pointer',
              transition: 'all 0.2s',
              position: 'relative',
            }}
          >
            {tab.icon}
            {tab.label}
            {tab.id === 'notifications' && unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '6px',
                right: '10px',
                background: activeTab === tab.id ? 'white' : 'var(--brand-primary)',
                color: activeTab === tab.id ? 'var(--brand-primary)' : 'white',
                fontSize: '10px',
                fontWeight: '700',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>{unreadCount}</span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="card" style={{ padding: '28px', maxWidth: '520px' }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', marginBottom: '24px' }}>
            Edit Profile
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{
                fontSize: '13px', fontWeight: '600',
                color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif',
                display: 'block', marginBottom: '8px',
              }}>Full Name</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Apna naam likhein"
                className="input-field"
              />
            </div>

            <div>
              <label style={{
                fontSize: '13px', fontWeight: '600',
                color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif',
                display: 'block', marginBottom: '8px',
              }}>Phone Number</label>
              <input
                value={user.phone}
                disabled
                className="input-field"
                style={{ opacity: 0.6, cursor: 'not-allowed' }}
              />
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginTop: '4px' }}>
                Phone number change nahi ho sakta
              </p>
            </div>

            <div>
              <label style={{
                fontSize: '13px', fontWeight: '600',
                color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif',
                display: 'block', marginBottom: '8px',
              }}>Area in Attock</label>
              <select
                value={area}
                onChange={e => setArea(e.target.value)}
                className="input-field"
              >
                {ATTOCK_AREAS.map(a => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary"
              style={{ alignSelf: 'flex-start', padding: '12px 28px' }}
            >
              {saving ? '⏳ Saving...' : '✅ Save Changes'}
            </button>
          </div>
        </div>
      )}

      {/* Ads Tab */}
      {activeTab === 'ads' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', margin: 0 }}>My Ads</h3>
            <a href="/post-ad" className="btn-primary" style={{ fontSize: '13px', padding: '8px 16px', textDecoration: 'none' }}>
              + Post New Ad
            </a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {DUMMY_ADS.map((ad) => (
              <div key={ad.id} className="card" style={{ padding: '16px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                <img
                  src={ad.image}
                  alt={ad.title}
                  style={{ width: '80px', height: '64px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                    <h4 style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: 'var(--text-primary)',
                      margin: 0,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}>{ad.title}</h4>
                    <Badge variant={ad.status}>{ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}</Badge>
                  </div>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '800',
                    color: 'var(--brand-primary)',
                    fontFamily: 'Syne, sans-serif',
                    marginBottom: '4px',
                  }}>{formatPrice(ad.price)}</div>
                  <div style={{
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                    fontFamily: 'DM Sans, sans-serif',
                  }}>
                    {ad.views} views • {timeAgo(ad.createdAt)}
                    {ad.rejectionReason && (
                      <span style={{ color: 'var(--danger)', marginLeft: '8px' }}>
                        Reason: {ad.rejectionReason}
                      </span>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  
                    <a href={`/ads/${ad.id}`}
                    style={{
                      padding: '8px 14px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-default)',
                      borderRadius: '10px',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      fontFamily: 'DM Sans, sans-serif',
                    }}>
                  View</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', margin: 0 }}>
              Notifications {unreadCount > 0 && (
                <span style={{
                  background: 'var(--brand-primary)',
                  color: 'white',
                  fontSize: '12px',
                  padding: '2px 8px',
                  borderRadius: '20px',
                  marginLeft: '8px',
                  fontFamily: 'DM Sans, sans-serif',
                }}>{unreadCount} new</span>
              )}
            </h3>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--brand-primary)',
                  fontSize: '13px',
                  fontWeight: '600',
                  fontFamily: 'DM Sans, sans-serif',
                  cursor: 'pointer',
                }}
              >Mark all read</button>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {notifications.map((notif) => {
              const config = notifColors[notif.type] || notifColors.pending
              return (
                <div
                  key={notif.id}
                  onClick={() => handleMarkRead(notif.id)}
                  className="card"
                  style={{
                    padding: '16px',
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'flex-start',
                    cursor: 'pointer',
                    opacity: notif.isRead ? 0.75 : 1,
                    borderLeft: notif.isRead ? '3px solid transparent' : '3px solid var(--brand-primary)',
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: config.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    flexShrink: 0,
                  }}>{config.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: 'var(--text-primary)',
                      fontFamily: 'DM Sans, sans-serif',
                      marginBottom: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}>
                      {notif.title}
                      {!notif.isRead && (
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: 'var(--brand-primary)',
                          display: 'inline-block',
                        }} />
                      )}
                    </div>
                    <p style={{
                      fontSize: '13px',
                      color: 'var(--text-secondary)',
                      fontFamily: 'DM Sans, sans-serif',
                      margin: 0,
                      lineHeight: '1.5',
                    }}>{notif.message}</p>
                    <span style={{
                      fontSize: '11px',
                      color: 'var(--text-muted)',
                      fontFamily: 'DM Sans, sans-serif',
                      marginTop: '6px',
                      display: 'block',
                    }}>{timeAgo(notif.createdAt)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Logout Button */}
      <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border-light)' }}>
        <button
          onClick={() => {
            localStorage.removeItem('vexo_user')
            localStorage.removeItem('vexo_token')
            toast.success('Logged out successfully')
            router.push('/')
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: '1.5px solid var(--border-default)',
            borderRadius: '12px',
            padding: '10px 20px',
            color: 'var(--danger)',
            fontSize: '13px',
            fontWeight: '600',
            fontFamily: 'DM Sans, sans-serif',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#FEE2E2'
            e.currentTarget.style.borderColor = 'var(--danger)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'none'
            e.currentTarget.style.borderColor = 'var(--border-default)'
          }}
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  )
}
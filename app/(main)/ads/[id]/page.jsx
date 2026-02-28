'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Phone, MapPin, Eye, Clock, ChevronLeft, ChevronRight, Shield } from 'lucide-react'
import { formatPrice } from '../../../../src/utils/formatPrice'
import { formatDateTime, timeAgo } from '../../../../src/utils/formatDate'
import Badge from '../../../../src/components/ui/Badge'
import ShareAdButton from '../../../../src/components/ads/ShareAdButton'
import ReportAdModal from '../../../../src/components/ads/ReportAdModal'
import AdGrid from '../../../../src/components/ads/AdGrid'

// Dummy data — baad mein API se aayega
const DUMMY_AD = {
  id: '2',
  title: 'Toyota Corolla 2018 — 1.6 GLi Automatic',
  price: 3800000,
  isNegotiable: true,
  category: 'cars',
  area: 'Hazro',
  condition: 'Used',
  status: 'active',
  description: `Toyota Corolla 2018 model, 1.6 GLi Automatic transmission. Car is in excellent condition with all original parts. 

Key Features:
- Engine: 1600cc
- Transmission: Automatic  
- Color: Pearl White
- KMs Driven: 65,000
- Registered in: Attock
- Fuel: Petrol

Car has been regularly maintained from authorized service center. All documents are clear. Genuine buyers only please.`,
  images: [
    'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=500&fit=crop',
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=500&fit=crop',
    'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=500&fit=crop',
  ],
  specs: {
    'Make': 'Toyota',
    'Model': 'Corolla',
    'Year': '2018',
    'Engine': '1600cc',
    'Transmission': 'Automatic',
    'Color': 'Pearl White',
    'KMs Driven': '65,000 km',
    'Fuel Type': 'Petrol',
    'Registered City': 'Attock',
  },
  seller: {
    id: 's1',
    name: 'Ahmed Khan',
    phone: '+923001234567',
    memberSince: '2024-01-15',
    totalAds: 3,
    isVerified: true,
  },
  views: 340,
  createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  isFeatured: true,
}

const SIMILAR_ADS = [
  {
    id: '7',
    title: 'Suzuki Mehran VX 2019',
    price: 1450000,
    isNegotiable: true,
    category: 'cars',
    area: 'Jand',
    condition: 'Used',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    views: 178,
    sellerPhone: '+923001234567',
  },
]

export default function AdDetailPage() {
  const { id } = useParams()
  const [currentImage, setCurrentImage] = useState(0)
  const ad = DUMMY_AD

  const handleCall = () => {
    window.location.href = `tel:${ad.seller.phone}`
  }

  const handleWhatsApp = () => {
    const msg = `Hi, I'm interested in your ad: ${ad.title} — ${formatPrice(ad.price)}`
    window.open(`https://wa.me/${ad.seller.phone.replace('+', '')}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  const prevImage = () => setCurrentImage(i => (i === 0 ? ad.images.length - 1 : i - 1))
  const nextImage = () => setCurrentImage(i => (i === ad.images.length - 1 ? 0 : i + 1))

  return (
    <div className="page-container" style={{ paddingTop: '24px', paddingBottom: '48px' }}>

      {/* Breadcrumb */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '20px',
        fontSize: '13px',
        fontFamily: 'DM Sans, sans-serif',
        color: 'var(--text-muted)',
      }}>
        <a href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</a>
        <span>›</span>
        <a href={`/category/${ad.category}`} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
          {ad.category}
        </a>
        <span>›</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
          {ad.title.slice(0, 30)}...
        </span>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) 340px',
        gap: '24px',
        alignItems: 'start',
      }}>

        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Image Gallery */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ position: 'relative', paddingTop: '56%', background: '#f0f0f0' }}>
              <img
                src={ad.images[currentImage]}
                alt={ad.title}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'opacity 0.3s',
                }}
              />

              {ad.images.length > 1 && (
                <>
                  <button onClick={prevImage} style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(255,255,255,0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-md)',
                  }}><ChevronLeft size={18} /></button>

                  <button onClick={nextImage} style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(255,255,255,0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-md)',
                  }}><ChevronRight size={18} /></button>

                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    background: 'rgba(0,0,0,0.6)',
                    color: 'white',
                    fontSize: '12px',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    fontFamily: 'DM Sans, sans-serif',
                  }}>
                    {currentImage + 1}/{ad.images.length}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {ad.images.length > 1 && (
              <div style={{
                display: 'flex',
                gap: '8px',
                padding: '12px',
                overflowX: 'auto',
              }}>
                {ad.images.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    style={{
                      width: '72px',
                      height: '54px',
                      flexShrink: 0,
                      borderRadius: '8px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: `2px solid ${currentImage === i ? 'var(--brand-primary)' : 'transparent'}`,
                      transition: 'border-color 0.2s',
                    }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Ad Info */}
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '16px' }}>
              <div style={{ flex: 1 }}>
                {ad.isFeatured && (
                  <Badge variant="featured" className="mb-2" style={{ marginBottom: '8px', display: 'inline-block' }}>
                    ⭐ Featured
                  </Badge>
                )}
                <h1 style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '22px',
                  fontWeight: '800',
                  color: 'var(--text-primary)',
                  lineHeight: '1.3',
                  margin: '8px 0',
                }}>{ad.title}</h1>
                <div style={{
                  fontSize: '28px',
                  fontWeight: '800',
                  color: 'var(--brand-primary)',
                  fontFamily: 'Syne, sans-serif',
                }}>
                  {formatPrice(ad.price)}
                  {ad.isNegotiable && (
                    <span style={{
                      fontSize: '13px',
                      fontWeight: '500',
                      color: 'var(--text-muted)',
                      marginLeft: '8px',
                      fontFamily: 'DM Sans, sans-serif',
                    }}>Negotiable</span>
                  )}
                </div>
              </div>
              <Badge variant={ad.condition === 'Used' ? 'sold' : 'approved'}>
                {ad.condition}
              </Badge>
            </div>

            {/* Meta info */}
            <div style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
              padding: '12px 0',
              borderTop: '1px solid var(--border-light)',
              borderBottom: '1px solid var(--border-light)',
              marginBottom: '20px',
            }}>
              {[
                { icon: <MapPin size={14} />, text: `${ad.area}, Attock` },
                { icon: <Eye size={14} />, text: `${ad.views} views` },
                { icon: <Clock size={14} />, text: timeAgo(ad.createdAt) },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                  fontFamily: 'DM Sans, sans-serif',
                }}>
                  {item.icon} {item.text}
                </div>
              ))}
            </div>

            {/* Description */}
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: '16px',
                marginBottom: '10px',
              }}>Description</h3>
              <p style={{
                fontSize: '14px',
                color: 'var(--text-secondary)',
                fontFamily: 'DM Sans, sans-serif',
                lineHeight: '1.8',
                whiteSpace: 'pre-line',
              }}>{ad.description}</p>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
              <ShareAdButton ad={ad} />
              <ReportAdModal adId={ad.id} adTitle={ad.title} />
            </div>
          </div>

          {/* Specs Table */}
          {ad.specs && Object.keys(ad.specs).length > 0 && (
            <div className="card" style={{ padding: '24px' }}>
              <h3 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: '16px',
                marginBottom: '16px',
              }}>Specifications</h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0',
                border: '1px solid var(--border-light)',
                borderRadius: '12px',
                overflow: 'hidden',
              }}>
                {Object.entries(ad.specs).map(([key, val], i) => (
                  <div key={key} style={{
                    display: 'flex',
                    padding: '12px 16px',
                    background: i % 2 === 0 ? 'white' : 'var(--bg-secondary)',
                    borderBottom: i < Object.keys(ad.specs).length - 2 ? '1px solid var(--border-light)' : 'none',
                  }}>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: '600',
                      color: 'var(--text-muted)',
                      fontFamily: 'DM Sans, sans-serif',
                      width: '110px',
                      flexShrink: 0,
                    }}>{key}</span>
                    <span style={{
                      fontSize: '13px',
                      fontWeight: '600',
                      color: 'var(--text-primary)',
                      fontFamily: 'DM Sans, sans-serif',
                    }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Similar Ads */}
          <div>
            <h2 className="section-title" style={{ marginBottom: '8px' }}>Similar Ads</h2>
            <p className="section-subtitle">Attock mein aur bhi options</p>
            <AdGrid ads={SIMILAR_ADS} cols={3} />
          </div>
        </div>

        {/* Right Column — Seller Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'sticky', top: '80px' }}>

          {/* Call Card */}
          <div className="card" style={{ padding: '20px' }}>
            <h3 style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '16px',
              marginBottom: '16px',
            }}>Contact Seller</h3>

            <button
              onClick={handleCall}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '15px', marginBottom: '10px' }}
            >
              <Phone size={18} /> Call Seller
            </button>

            <button
              onClick={handleWhatsApp}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '14px',
                background: '#25D366',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                fontSize: '15px',
                fontWeight: '600',
                fontFamily: 'DM Sans, sans-serif',
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#20BA5A'}
              onMouseLeave={e => e.currentTarget.style.background = '#25D366'}
            >
              💬 WhatsApp
            </button>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '12px',
              padding: '10px',
              background: 'var(--bg-secondary)',
              borderRadius: '10px',
              fontSize: '12px',
              color: 'var(--text-muted)',
              fontFamily: 'DM Sans, sans-serif',
            }}>
              <Shield size={13} color="var(--success)" />
              Safety tip: Deal in person at a safe location
            </div>
          </div>

          {/* Seller Info */}
          <div className="card" style={{ padding: '20px' }}>
            <h3 style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '15px',
              marginBottom: '16px',
            }}>Seller Info</h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: 'var(--brand-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                color: 'white',
                fontFamily: 'Syne, sans-serif',
                fontWeight: '800',
                flexShrink: 0,
              }}>
                {ad.seller.name.charAt(0)}
              </div>
              <div>
                <div style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontWeight: '700',
                  fontSize: '15px',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}>
                  {ad.seller.name}
                  {ad.seller.isVerified && (
                    <span style={{ color: 'var(--info)', fontSize: '14px' }}>✓</span>
                  )}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  fontFamily: 'DM Sans, sans-serif',
                  marginTop: '2px',
                }}>
                  {ad.seller.totalAds} ads • Member since {new Date(ad.seller.memberSince).getFullYear()}
                </div>
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              color: 'var(--text-muted)',
              fontFamily: 'DM Sans, sans-serif',
            }}>
              <MapPin size={12} /> Attock, Punjab
            </div>
          </div>

          {/* Posted Date */}
          <div style={{
            padding: '14px 16px',
            background: 'white',
            borderRadius: '14px',
            border: '1px solid var(--border-light)',
            fontSize: '12px',
            color: 'var(--text-muted)',
            fontFamily: 'DM Sans, sans-serif',
            lineHeight: '1.6',
          }}>
            📅 Posted: {formatDateTime(ad.createdAt)}<br />
            🔢 Ad ID: #{ad.id}
          </div>
        </div>

      </div>
    </div>
  )
}
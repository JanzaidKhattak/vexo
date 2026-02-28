'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Upload, X, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { CATEGORIES } from '../../../src/constants/categories'
import { ATTOCK_AREAS } from '../../../src/constants/attockAreas'
import MobileForm from '../../../src/components/forms/MobileForm'
import CarForm from '../../../src/components/forms/CarForm'
import MotorcycleForm from '../../../src/components/forms/MotorcycleForm'
import ElectronicsForm from '../../../src/components/forms/ElectronicsForm'
import FurnitureForm from '../../../src/components/forms/FurnitureForm'
import FashionForm from '../../../src/components/forms/FashionForm'
import OthersForm from '../../../src/components/forms/OthersForm'

const CATEGORY_FORMS = {
  'mobiles': MobileForm,
  'cars': CarForm,
  'motorcycles': MotorcycleForm,
  'electronics': ElectronicsForm,
  'furniture-home': FurnitureForm,
  'fashion-beauty': FashionForm,
  'others': OthersForm,
}

const STEPS = ['Category', 'Details', 'Photos & Price', 'Review']

export default function PostAdPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [images, setImages] = useState([])
  const [price, setPrice] = useState('')
  const [isNegotiable, setIsNegotiable] = useState(false)
  const [area, setArea] = useState('')
  const [description, setDescription] = useState('')
  const [title, setTitle] = useState('')
  const [categoryData, setCategoryData] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [isDraft, setIsDraft] = useState(false)

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    if (images.length + files.length > 8) {
      toast.error('Maximum 8 images allowed')
      return
    }
    const newImages = files.map(file => ({
      id: Math.random().toString(36).slice(2),
      file,
      preview: URL.createObjectURL(file),
    }))
    setImages(prev => [...prev, ...newImages])
  }

  const removeImage = (id) => {
    setImages(prev => prev.filter(img => img.id !== id))
  }

  const handleSubmit = async () => {
    if (!title.trim()) { toast.error('Title required'); return }
    if (!price) { toast.error('Price required'); return }
    if (!area) { toast.error('Area required'); return }

    setSubmitting(true)
    try {
      await new Promise(r => setTimeout(r, 1200))
      toast.success('Ad submitted! Pending review within 24 hours.')
      router.push('/profile?tab=ads')
    } catch {
      toast.error('Failed to submit ad')
    } finally {
      setSubmitting(false)
    }
  }

  const handleSaveDraft = () => {
    setIsDraft(true)
    toast.success('Draft saved!')
  }

  const CategoryForm = selectedCategory ? CATEGORY_FORMS[selectedCategory.id] : null

  return (
    <div className="page-container" style={{ paddingTop: '24px', paddingBottom: '48px', maxWidth: '720px' }}>

      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '26px', fontWeight: '800', marginBottom: '6px' }}>
          Post Your Ad
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
          Fill in the details to post your ad on VEXO Attock
        </p>
      </div>

      {/* Step Indicator */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: '32px',
        background: 'white',
        borderRadius: '16px',
        padding: '16px 20px',
        border: '1px solid var(--border-light)',
        boxShadow: 'var(--shadow-sm)',
      }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: i < step ? 'var(--success)' : i === step ? 'var(--brand-primary)' : 'var(--bg-secondary)',
                color: i <= step ? 'white' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: '700',
                fontFamily: 'DM Sans, sans-serif',
                transition: 'all 0.3s',
                flexShrink: 0,
              }}>
                {i < step ? '✓' : i + 1}
              </div>
              <span style={{
                fontSize: '12px',
                fontWeight: i === step ? '600' : '400',
                color: i === step ? 'var(--text-primary)' : 'var(--text-muted)',
                fontFamily: 'DM Sans, sans-serif',
                whiteSpace: 'nowrap',
              }}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1,
                height: '2px',
                background: i < step ? 'var(--success)' : 'var(--border-default)',
                margin: '0 12px',
                transition: 'background 0.3s',
              }} />
            )}
          </div>
        ))}
      </div>

      {/* Step 0 — Select Category */}
      {step === 0 && (
        <div className="card" style={{ padding: '28px' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', marginBottom: '20px' }}>
            Select Category
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
            gap: '12px',
          }}>
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat)
                  setStep(1)
                }}
                style={{
                  padding: '20px 16px',
                  textAlign: 'center',
                  borderRadius: '14px',
                  border: `2px solid ${selectedCategory?.id === cat.id ? 'var(--brand-primary)' : 'var(--border-light)'}`,
                  background: selectedCategory?.id === cat.id ? 'var(--brand-light)' : 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--brand-primary)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  if (selectedCategory?.id !== cat.id) {
                    e.currentTarget.style.borderColor = 'var(--border-light)'
                  }
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--text-primary)',
                  fontFamily: 'DM Sans, sans-serif',
                }}>{cat.name}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 1 — Category Specific Form */}
      {step === 1 && CategoryForm && (
        <div className="card" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
            <span style={{ fontSize: '24px' }}>{selectedCategory.icon}</span>
            <div>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', margin: 0 }}>
                {selectedCategory.name} Details
              </h2>
              <button
                onClick={() => setStep(0)}
                style={{
                  background: 'none', border: 'none',
                  color: 'var(--brand-primary)', fontSize: '12px',
                  fontFamily: 'DM Sans, sans-serif', cursor: 'pointer', padding: 0,
                }}
              >← Change category</button>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              fontSize: '13px', fontWeight: '600',
              color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif',
              display: 'block', marginBottom: '8px',
            }}>
              Ad Title <span style={{ color: 'var(--brand-primary)' }}>*</span>
            </label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder={`e.g. ${selectedCategory.name} for sale in Attock`}
              className="input-field"
              maxLength={100}
            />
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginTop: '4px' }}>
              {title.length}/100 characters
            </p>
          </div>

          <CategoryForm data={categoryData} onChange={setCategoryData} />

          <div style={{ marginTop: '20px' }}>
            <label style={{
              fontSize: '13px', fontWeight: '600',
              color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif',
              display: 'block', marginBottom: '8px',
            }}>
              Description
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Ad ki details likhein — condition, features, etc."
              rows={4}
              maxLength={1000}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '12px',
                border: '1.5px solid var(--border-default)',
                outline: 'none',
                fontSize: '14px',
                fontFamily: 'DM Sans, sans-serif',
                resize: 'vertical',
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--brand-primary)'}
              onBlur={e => e.target.style.borderColor = 'var(--border-default)'}
            />
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginTop: '4px' }}>
              {description.length}/1000
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
            <button onClick={() => setStep(0)} className="btn-secondary" style={{ flex: 1 }}>← Back</button>
            <button
              onClick={() => {
                if (!title.trim()) { toast.error('Title required'); return }
                setStep(2)
              }}
              className="btn-primary"
              style={{ flex: 2 }}
            >
              Next: Photos & Price →
            </button>
          </div>
        </div>
      )}

      {/* Step 2 — Photos & Price */}
      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Photo Upload */}
          <div className="card" style={{ padding: '28px' }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', marginBottom: '6px' }}>
              Upload Photos
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', marginBottom: '20px' }}>
              Maximum 8 photos. First photo will be the cover image.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
              gap: '10px',
            }}>
              {images.map((img, i) => (
                <div key={img.id} style={{
                  position: 'relative',
                  paddingTop: '100%',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: i === 0 ? '2px solid var(--brand-primary)' : '2px solid var(--border-light)',
                }}>
                  <img
                    src={img.preview}
                    alt=""
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {i === 0 && (
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'var(--brand-primary)',
                      color: 'white',
                      fontSize: '10px',
                      textAlign: 'center',
                      padding: '2px',
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: '600',
                    }}>Cover</div>
                  )}
                  <button
                    onClick={() => removeImage(img.id)}
                    style={{
                      position: 'absolute',
                      top: '4px',
                      right: '4px',
                      width: '22px',
                      height: '22px',
                      background: 'rgba(0,0,0,0.6)',
                      border: 'none',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: 'white',
                    }}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}

              {images.length < 8 && (
                <label style={{
                  paddingTop: '100%',
                  borderRadius: '12px',
                  border: '2px dashed var(--border-default)',
                  display: 'block',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'border-color 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--brand-primary)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-default)'}
                >
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    color: 'var(--text-muted)',
                  }}>
                    <Upload size={20} />
                    <span style={{ fontSize: '10px', fontFamily: 'DM Sans, sans-serif' }}>Add Photo</span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              )}
            </div>
          </div>

          {/* Price & Location */}
          <div className="card" style={{ padding: '28px' }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', marginBottom: '20px' }}>
              Price & Location
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{
                  fontSize: '13px', fontWeight: '600',
                  color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif',
                  display: 'block', marginBottom: '8px',
                }}>
                  Price (Rs) <span style={{ color: 'var(--brand-primary)' }}>*</span>
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                  placeholder="Enter price"
                  className="input-field"
                  min="0"
                />
              </div>

              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                padding: '12px 16px',
                borderRadius: '12px',
                border: `1.5px solid ${isNegotiable ? 'var(--brand-primary)' : 'var(--border-default)'}`,
                background: isNegotiable ? 'var(--brand-light)' : 'white',
                transition: 'all 0.2s',
              }}>
                <input
                  type="checkbox"
                  checked={isNegotiable}
                  onChange={e => setIsNegotiable(e.target.checked)}
                  style={{ display: 'none' }}
                />
                <div style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '6px',
                  border: `2px solid ${isNegotiable ? 'var(--brand-primary)' : 'var(--border-default)'}`,
                  background: isNegotiable ? 'var(--brand-primary)' : 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.2s',
                }}>
                  {isNegotiable && <span style={{ color: 'white', fontSize: '12px', fontWeight: '700' }}>✓</span>}
                </div>
                <span style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  fontFamily: 'DM Sans, sans-serif',
                  color: isNegotiable ? 'var(--brand-primary)' : 'var(--text-primary)',
                }}>Price is Negotiable</span>
              </label>

              <div>
                <label style={{
                  fontSize: '13px', fontWeight: '600',
                  color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif',
                  display: 'block', marginBottom: '8px',
                }}>
                  Area in Attock <span style={{ color: 'var(--brand-primary)' }}>*</span>
                </label>
                <select
                  value={area}
                  onChange={e => setArea(e.target.value)}
                  className="input-field"
                >
                  <option value="">Select your area</option>
                  {ATTOCK_AREAS.map(a => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => setStep(1)} className="btn-secondary" style={{ flex: 1 }}>← Back</button>
            <button
              onClick={() => {
                if (!price) { toast.error('Price required'); return }
                if (!area) { toast.error('Area required'); return }
                setStep(3)
              }}
              className="btn-primary"
              style={{ flex: 2 }}
            >
              Review Ad →
            </button>
          </div>
        </div>
      )}

      {/* Step 3 — Review */}
      {step === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="card" style={{ padding: '28px' }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', marginBottom: '20px' }}>
              Review Your Ad
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Category', value: `${selectedCategory?.icon} ${selectedCategory?.name}` },
                { label: 'Title', value: title },
                { label: 'Price', value: `Rs ${Number(price).toLocaleString()}${isNegotiable ? ' (Negotiable)' : ''}` },
                { label: 'Area', value: area + ', Attock' },
                { label: 'Photos', value: `${images.length} photo(s) uploaded` },
              ].map((item) => (
                <div key={item.label} style={{
                  display: 'flex',
                  gap: '16px',
                  padding: '12px 0',
                  borderBottom: '1px solid var(--border-light)',
                }}>
                  <span style={{
                    fontSize: '13px',
                    color: 'var(--text-muted)',
                    fontFamily: 'DM Sans, sans-serif',
                    width: '80px',
                    flexShrink: 0,
                  }}>{item.label}</span>
                  <span style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    color: 'var(--text-primary)',
                    fontFamily: 'DM Sans, sans-serif',
                  }}>{item.value}</span>
                </div>
              ))}
            </div>

            {/* Info Box */}
            <div style={{
              background: '#FEF3C7',
              border: '1px solid #FDE68A',
              borderRadius: '12px',
              padding: '14px 16px',
              marginTop: '20px',
              fontSize: '13px',
              color: '#92400E',
              fontFamily: 'DM Sans, sans-serif',
              lineHeight: '1.6',
            }}>
              ⏳ <strong>Review Process:</strong> Aapka ad submit hone ke baad 24 ghante mein review hoga.
              Approve hone pe aapko notification aayega.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => setStep(2)} className="btn-secondary" style={{ flex: 1 }}>← Back</button>
            <button onClick={handleSaveDraft} className="btn-dark" style={{ flex: 1 }}>
              💾 Save Draft
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="btn-primary"
              style={{ flex: 2, opacity: submitting ? 0.7 : 1 }}
            >
              {submitting ? '⏳ Submitting...' : '🚀 Submit Ad'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
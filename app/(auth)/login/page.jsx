'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../../src/context/AuthContext'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [step, setStep] = useState(1)
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [timer, setTimer] = useState(0)

  const handleGetOtp = async (e) => {
    e.preventDefault()
    const cleaned = phone.replace(/\s/g, '')
    if (!/^03\d{9}$/.test(cleaned)) {
      toast.error('Enter a valid Pakistani number (03XXXXXXXXX)')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setStep(2)
    setTimer(60)
    const interval = setInterval(() => {
      setTimer(t => { if (t <= 1) { clearInterval(interval); return 0 } return t - 1 })
    }, 1000)
    toast.success('OTP sent!')
  }

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus()
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    const code = otp.join('')
    if (code.length !== 6) { toast.error('Enter complete OTP'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    login({ id: '1', name: 'Ahmed Khan', phone: `+92${phone.slice(1)}`, area: 'Attock City', isVerified: true })
    toast.success('Login successful!')
    router.push('/')
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#111827',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(230,57,70,0.1) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-100px', left: '-100px',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(230,57,70,0.06) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '40px',
        width: '100%',
        maxWidth: '420px',
        position: 'relative',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '8px',
          }}>
            <div style={{
              width: '36px', height: '36px',
              background: 'var(--brand-primary)',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontWeight: '800', fontSize: '16px',
              fontFamily: 'Inter, sans-serif',
            }}>V</div>
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: '800', fontSize: '20px',
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
            }}>VEXO</span>
          </div>
          <p style={{
            fontSize: '13px', color: 'var(--text-muted)',
            fontFamily: 'Inter, sans-serif',
          }}>Verified Exchange Online • Attock</p>
        </div>

        {/* Step Indicator */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: '8px',
          marginBottom: '28px',
        }}>
          {[1, 2].map(s => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '24px', height: '24px', borderRadius: '50%',
                background: s <= step ? 'var(--brand-primary)' : 'var(--bg-tertiary)',
                color: s <= step ? 'white' : 'var(--text-muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '11px', fontWeight: '700', fontFamily: 'Inter, sans-serif',
              }}>{s < step ? '✓' : s}</div>
              <span style={{
                fontSize: '12px', fontFamily: 'Inter, sans-serif',
                color: s === step ? 'var(--text-primary)' : 'var(--text-muted)',
                fontWeight: s === step ? '600' : '400',
              }}>{s === 1 ? 'Phone Number' : 'Verify OTP'}</span>
              {s < 2 && <div style={{ width: '32px', height: '1px', background: 'var(--border-default)' }} />}
            </div>
          ))}
        </div>

        {step === 1 ? (
          <form onSubmit={handleGetOtp}>
            <h2 style={{
              fontSize: '20px', fontWeight: '700',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '-0.02em', marginBottom: '6px',
            }}>Welcome Back</h2>
            <p style={{
              fontSize: '13px', color: 'var(--text-muted)',
              fontFamily: 'Inter, sans-serif', marginBottom: '24px',
            }}>Enter your Pakistani mobile number</p>

            <label style={{
              fontSize: '13px', fontWeight: '600',
              fontFamily: 'Inter, sans-serif', display: 'block', marginBottom: '8px',
            }}>
              Mobile Number <span style={{ color: 'var(--brand-primary)' }}>*</span>
            </label>

            <div style={{
              display: 'flex', border: '1.5px solid var(--border-default)',
              borderRadius: '8px', overflow: 'hidden', marginBottom: '6px',
            }}>
              <div style={{
                padding: '10px 14px',
                background: 'var(--bg-secondary)',
                borderRight: '1px solid var(--border-default)',
                fontSize: '13px', fontWeight: '600',
                color: 'var(--text-secondary)',
                fontFamily: 'Inter, sans-serif',
                whiteSpace: 'nowrap',
              }}>PK +92</div>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="03001234567"
                maxLength={11}
                style={{
                  flex: 1, border: 'none', outline: 'none',
                  padding: '10px 14px', fontSize: '14px',
                  fontFamily: 'Inter, sans-serif', color: 'var(--text-primary)',
                }}
              />
            </div>
            <p style={{
              fontSize: '11px', color: 'var(--text-muted)',
              fontFamily: 'Inter, sans-serif', marginBottom: '20px',
            }}>Pakistani numbers only (+92)</p>

            <button type="submit" disabled={loading} className="btn-primary" style={{
              width: '100%', padding: '12px',
              opacity: loading ? 0.7 : 1,
            }}>
              {loading ? 'Sending...' : 'Get OTP'}
            </button>

            <p style={{
              textAlign: 'center', fontSize: '12px',
              color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif',
              marginTop: '16px',
            }}>
              By logging in you agree to our{' '}
              <a href="/terms" style={{ color: 'var(--brand-primary)', textDecoration: 'none', fontWeight: '500' }}>Terms</a>
              {' '}and{' '}
              <a href="/privacy-policy" style={{ color: 'var(--brand-primary)', textDecoration: 'none', fontWeight: '500' }}>Privacy Policy</a>
            </p>
          </form>
        ) : (
          <form onSubmit={handleVerify}>
            <h2 style={{
              fontSize: '20px', fontWeight: '700',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '-0.02em', marginBottom: '6px',
            }}>Enter OTP</h2>
            <p style={{
              fontSize: '13px', color: 'var(--text-muted)',
              fontFamily: 'Inter, sans-serif', marginBottom: '24px',
            }}>
              Sent to +92{phone.slice(1).replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3')}
            </p>

            <div style={{
              display: 'flex', gap: '8px',
              justifyContent: 'center', marginBottom: '20px',
            }}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleOtpChange(i, e.target.value)}
                  onKeyDown={e => handleOtpKeyDown(i, e)}
                  style={{
                    width: '44px', height: '52px',
                    textAlign: 'center',
                    border: `1.5px solid ${digit ? 'var(--brand-primary)' : 'var(--border-default)'}`,
                    borderRadius: '8px', fontSize: '20px',
                    fontWeight: '700', fontFamily: 'Inter, sans-serif',
                    color: 'var(--text-primary)', outline: 'none',
                    transition: 'border-color 0.15s',
                  }}
                />
              ))}
            </div>

            <button type="submit" disabled={loading} className="btn-primary" style={{
              width: '100%', padding: '12px', marginBottom: '12px',
              opacity: loading ? 0.7 : 1,
            }}>
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>

            <div style={{ textAlign: 'center' }}>
              {timer > 0 ? (
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
                  Resend in <strong>{timer}s</strong>
                </p>
              ) : (
                <button type="button" onClick={handleGetOtp} style={{
                  background: 'none', border: 'none',
                  color: 'var(--brand-primary)', fontSize: '13px',
                  fontWeight: '600', fontFamily: 'Inter, sans-serif',
                  cursor: 'pointer',
                }}>Resend OTP</button>
              )}
            </div>

            <button type="button" onClick={() => setStep(1)} style={{
              display: 'block', width: '100%', marginTop: '12px',
              background: 'none', border: 'none',
              color: 'var(--text-muted)', fontSize: '12px',
              fontFamily: 'Inter, sans-serif', cursor: 'pointer',
            }}>Change number</button>
          </form>
        )}
      </div>
    </div>
  )
}
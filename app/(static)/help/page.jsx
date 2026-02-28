'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const FAQS = [
  {
    q: 'VEXO pe ad kaise post karein?',
    a: 'Post Ad button click karein, category select karein, details fill karein, photos upload karein, price aur area choose karein, phir submit karein. Aapka ad 24 ghante mein review hoga.',
  },
  {
    q: 'Kya VEXO free hai?',
    a: 'Haan! VEXO pe ad posting bilkul free hai. Koi hidden charges nahi hain.',
  },
  {
    q: 'Mera ad approve kyun nahi hua?',
    a: 'Ad reject hone ke reasons: wrong category, inappropriate content, fake price, ya incomplete information. Rejection notification mein reason likha hoga. Fix karke dobara post karein.',
  },
  {
    q: 'Sirf Attock ke log hi post kar sakte hain?',
    a: 'Haan, VEXO Attock district ke liye hai. Sirf Attock mein physically present log ads post ya sellers ko contact kar sakte hain. Viewing globally allowed hai.',
  },
  {
    q: 'Seller se contact kaise karein?',
    a: 'Ad detail page pe "Call Seller" ya "WhatsApp" button click karein. Direct phone/WhatsApp se contact hoga — koi in-app chat nahi hai.',
  },
  {
    q: 'Mera account ban kyun hua?',
    a: 'Account ban hone ki wajah: fraud/scam, fake ads, multiple accounts, ya terms violation. Unban ke liye WhatsApp support se contact karein.',
  },
  {
    q: 'OTP nahi aa raha?',
    a: 'Check karein ke number sahi hai. 60 seconds baad "Resend OTP" click karein. Agar phir bhi nahi aaya toh WhatsApp support se contact karein.',
  },
  {
    q: 'Ad delete kaise karein?',
    a: 'Profile > My Ads mein apna ad dhundein aur delete option use karein. Ek baar delete hone pe wapas nahi aayega.',
  },
]

function FaqItem({ faq }) {
  const [open, setOpen] = useState(false)

  return (
    <div style={{
      background: 'white',
      borderRadius: '14px',
      border: `1.5px solid ${open ? 'var(--brand-primary)' : 'var(--border-light)'}`,
      overflow: 'hidden',
      transition: 'border-color 0.2s',
      marginBottom: '10px',
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: '12px',
        }}
      >
        <span style={{
          fontSize: '14px',
          fontWeight: '600',
          fontFamily: 'DM Sans, sans-serif',
          color: open ? 'var(--brand-primary)' : 'var(--text-primary)',
          flex: 1,
        }}>{faq.q}</span>
        <span style={{ color: open ? 'var(--brand-primary)' : 'var(--text-muted)', flexShrink: 0 }}>
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>
      {open && (
        <div style={{
          padding: '0 20px 18px',
          fontSize: '14px',
          color: 'var(--text-secondary)',
          fontFamily: 'DM Sans, sans-serif',
          lineHeight: '1.7',
          borderTop: '1px solid var(--border-light)',
          paddingTop: '14px',
        }}>{faq.a}</div>
      )}
    </div>
  )
}

export default function HelpPage() {
  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px', maxWidth: '760px' }}>

      <div style={{ marginBottom: '36px' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>
          Help & Support
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
          VEXO ke baare mein koi sawaal? Hum madad ke liye haazir hain.
        </p>
      </div>

      {/* Contact Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '40px',
      }}>
        {[
          {
            icon: '💬',
            title: 'WhatsApp Support',
            desc: 'Mon–Sat, 9am–9pm',
            action: 'Chat Now',
            href: 'https://wa.me/923000000000',
            color: '#25D366',
          },
          {
            icon: '📍',
            title: 'Location',
            desc: 'Attock, Punjab, Pakistan',
            action: null,
            color: 'var(--brand-primary)',
          },
          {
            icon: '⏰',
            title: 'Ad Review Time',
            desc: 'Within 24 hours',
            action: null,
            color: '#3B82F6',
          },
        ].map((card) => (
          <div key={card.title} style={{
            background: 'white',
            borderRadius: '16px',
            border: '1px solid var(--border-light)',
            padding: '20px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>{card.icon}</div>
            <h3 style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '14px',
              fontWeight: '700',
              marginBottom: '4px',
              color: 'var(--text-primary)',
            }}>{card.title}</h3>
            <p style={{
              fontSize: '12px',
              color: 'var(--text-muted)',
              fontFamily: 'DM Sans, sans-serif',
              marginBottom: card.action ? '12px' : 0,
            }}>{card.desc}</p>
            {card.action && (
              <a href={card.href} target="_blank" rel="noreferrer" style={{
                display: 'inline-block',
                padding: '8px 16px',
                background: card.color,
                color: 'white',
                borderRadius: '10px',
                fontSize: '12px',
                fontWeight: '600',
                fontFamily: 'DM Sans, sans-serif',
                textDecoration: 'none',
              }}>{card.action}</a>
            )}
          </div>
        ))}
      </div>

      {/* FAQs */}
      <h2 style={{
        fontFamily: 'Syne, sans-serif',
        fontSize: '22px',
        fontWeight: '800',
        marginBottom: '20px',
      }}>Frequently Asked Questions</h2>

      {FAQS.map((faq) => (
        <FaqItem key={faq.q} faq={faq} />
      ))}

      {/* Still need help */}
      <div style={{
        marginTop: '32px',
        padding: '24px',
        background: 'linear-gradient(135deg, var(--brand-secondary), #16213E)',
        borderRadius: '20px',
        textAlign: 'center',
        color: 'white',
      }}>
        <div style={{ fontSize: '32px', marginBottom: '8px' }}>🤔</div>
        <h3 style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: '18px',
          fontWeight: '700',
          marginBottom: '8px',
        }}>Aur koi sawaal hai?</h3>
        <p style={{
          fontSize: '13px',
          color: 'rgba(255,255,255,0.7)',
          fontFamily: 'DM Sans, sans-serif',
          marginBottom: '16px',
        }}>Hum WhatsApp pe available hain — seedha message karein!</p>
        <a href="https://wa.me/923000000000" target="_blank" rel="noreferrer" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: '#25D366',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '14px',
          textDecoration: 'none',
          fontSize: '14px',
          fontWeight: '600',
          fontFamily: 'DM Sans, sans-serif',
        }}>
          💬 WhatsApp pe Contact Karein
        </a>
      </div>
    </div>
  )
}
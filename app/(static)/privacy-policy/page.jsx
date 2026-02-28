export default function PrivacyPolicyPage() {
  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px', maxWidth: '760px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>
          Privacy Policy
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
          Last updated: January 1, 2025
        </p>
      </div>

      {[
        {
          title: '1. Information We Collect',
          content: `We collect the following information when you use VEXO:
- Mobile phone number (for OTP verification)
- Name and profile information you provide
- Ad listings including photos, descriptions, and prices
- Location data (limited to Attock district verification)
- Device information and usage data for analytics`,
        },
        {
          title: '2. How We Use Your Information',
          content: `Your information is used to:
- Verify your identity via OTP
- Display your ads to potential buyers
- Send notifications about your ad status
- Prevent fraud and ensure platform safety
- Improve our services`,
        },
        {
          title: '3. Information Sharing',
          content: `We do NOT sell your personal information. Your phone number is only shared with potential buyers when you choose to list an ad. We may share information with law enforcement if required by law.`,
        },
        {
          title: '4. Data Security',
          content: `We take reasonable measures to protect your data. However, no internet transmission is 100% secure. We use industry-standard encryption for all data transfers.`,
        },
        {
          title: '5. Location Data',
          content: `VEXO is a location-specific marketplace for Attock, Pakistan. We verify your location to ensure compliance with our Attock-only posting policy. We do not store your precise GPS coordinates.`,
        },
        {
          title: '6. Your Rights',
          content: `You have the right to:
- Access your personal data
- Request deletion of your account
- Update your profile information
- Opt out of non-essential communications

To exercise these rights, contact us via WhatsApp support.`,
        },
        {
          title: '7. Contact Us',
          content: `For privacy concerns, contact us via WhatsApp at the number listed in the Help page. We aim to respond within 48 hours.`,
        },
      ].map((section) => (
        <div key={section.title} style={{
          marginBottom: '28px',
          padding: '24px',
          background: 'white',
          borderRadius: '16px',
          border: '1px solid var(--border-light)',
        }}>
          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: '17px',
            fontWeight: '700',
            marginBottom: '12px',
            color: 'var(--text-primary)',
          }}>{section.title}</h2>
          <p style={{
            fontSize: '14px',
            color: 'var(--text-secondary)',
            fontFamily: 'DM Sans, sans-serif',
            lineHeight: '1.8',
            whiteSpace: 'pre-line',
            margin: 0,
          }}>{section.content}</p>
        </div>
      ))}
    </div>
  )
}
export default function TermsPage() {
  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px', maxWidth: '760px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>
          Terms & Conditions
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
          Last updated: January 1, 2025
        </p>
      </div>

      {[
        {
          icon: '📍',
          title: '1. Location Restriction',
          content: `VEXO is exclusively for Attock district, Punjab, Pakistan. Only users physically located in Attock can post ads or contact sellers. Viewing ads is allowed from anywhere. Attempting to bypass this restriction will result in account suspension.`,
        },
        {
          icon: '📋',
          title: '2. Ad Posting Rules',
          content: `When posting ads on VEXO, you agree to:
- Only post items you own or have authority to sell
- Provide accurate descriptions, photos, and pricing
- Not post prohibited items (weapons, drugs, illegal services)
- Not post duplicate or spam ads
- Accept that all ads require admin approval before going live`,
        },
        {
          icon: '✅',
          title: '3. Ad Approval Process',
          content: `All ads are reviewed by our admin team within 24 hours. We reserve the right to reject any ad that violates our policies. You will receive a notification when your ad is approved or rejected with the reason.`,
        },
        {
          icon: '🔒',
          title: '4. Account Responsibility',
          content: `You are responsible for maintaining the security of your account. Do not share your OTP with anyone. VEXO will never ask for your OTP. Any activity under your account is your responsibility.`,
        },
        {
          icon: '⚠️',
          title: '5. Prohibited Activities',
          content: `The following are strictly prohibited:
- Fraud, scams, or deceptive listings
- Harassment of other users
- Posting fake prices or misleading information
- Creating multiple accounts
- Using VEXO for any illegal activity`,
        },
        {
          icon: '🤝',
          title: '6. Transactions',
          content: `VEXO is a platform that connects buyers and sellers. We are not responsible for the quality, safety, or legality of listed items. All transactions are between buyers and sellers directly. We recommend meeting in a public place for safety.`,
        },
        {
          icon: '⚖️',
          title: '7. Governing Law',
          content: `These terms are governed by the laws of Pakistan. Any disputes shall be resolved in courts of Attock district, Punjab.`,
        },
      ].map((section) => (
        <div key={section.title} style={{
          marginBottom: '16px',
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
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <span>{section.icon}</span>
            {section.title}
          </h2>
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
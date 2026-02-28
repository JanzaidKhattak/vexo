import HeroBanner from '../../src/components/home/HeroBanner'
import CategoryGrid from '../../src/components/home/CategoryGrid'
import TrendingSearches from '../../src/components/home/TrendingSearches'
import AdBannerSlot from '../../src/components/home/AdBannerSlot'
import TrendingAds from '../../src/components/home/TrendingAds'
import RecentAds from '../../src/components/home/RecentAds'

export default function HomePage() {
  return (
    <div>
      <HeroBanner />

      <div className="page-container">
        <AdBannerSlot type="leaderboard" />
      </div>

      <CategoryGrid />

      <TrendingSearches />

      <section style={{ paddingBottom: '48px' }}>
        <div className="page-container">
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{
              fontSize: '22px', fontWeight: '700',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '-0.02em', color: 'var(--text-primary)',
            }}>Trending Now</h2>
            <p style={{
              fontSize: '14px', color: 'var(--text-muted)',
              fontFamily: 'Inter, sans-serif', marginTop: '4px',
            }}>Most viewed ads in Attock</p>
          </div>
          <TrendingAds />
        </div>
      </section>

      <section style={{ paddingBottom: '48px' }}>
        <div className="page-container">
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{
              fontSize: '22px', fontWeight: '700',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '-0.02em', color: 'var(--text-primary)',
            }}>Recent Ads</h2>
            <p style={{
              fontSize: '14px', color: 'var(--text-muted)',
              fontFamily: 'Inter, sans-serif', marginTop: '4px',
            }}>Latest listings in Attock</p>
          </div>
          <RecentAds />
        </div>
      </section>
    </div>
  )
}
'use client'

import HeroBanner from '../../components/home/HeroBanner'
import CategoryGrid from '../../components/home/CategoryGrid'
import TrendingSearches from '../../components/home/TrendingSearches'
import TrendingAds from '../../components/home/TrendingAds'
import RecentAds from '../../components/home/RecentAds'
import AdBannerSlot from '../../components/home/AdBannerSlot'

// Dummy ads data — baad mein API se aayega
const DUMMY_ADS = [
  {
    id: '1',
    title: 'Samsung Galaxy A54 — 8GB/256GB',
    price: 75000,
    isNegotiable: true,
    category: 'mobiles',
    area: 'Attock City',
    condition: 'Used',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    views: 124,
    isFeatured: false,
  },
  {
    id: '2',
    title: 'Toyota Corolla 2018 — 1.6 GLi',
    price: 3800000,
    isNegotiable: true,
    category: 'cars',
    area: 'Hazro',
    condition: 'Used',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    views: 340,
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Honda CD 70 2022 — Good Condition',
    price: 145000,
    isNegotiable: false,
    category: 'motorcycles',
    area: 'Pindigheb',
    condition: 'Used',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    views: 89,
    isFeatured: false,
  },
  {
    id: '4',
    title: 'Samsung 43" 4K Smart TV',
    price: 95000,
    isNegotiable: true,
    category: 'electronics',
    area: 'Fateh Jang',
    condition: 'Like New',
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    views: 210,
    isFeatured: false,
  },
  {
    id: '5',
    title: 'Wooden Double Bed with Mattress',
    price: 35000,
    isNegotiable: true,
    category: 'furniture-home',
    area: 'Attock City',
    condition: 'Used',
    image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    views: 67,
    isFeatured: false,
  },
  {
    id: '6',
    title: 'iPhone 13 — 128GB — Midnight',
    price: 185000,
    isNegotiable: false,
    category: 'mobiles',
    area: 'Hasan Abdal',
    condition: 'Used',
    image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    views: 456,
    isFeatured: true,
  },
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
    isFeatured: false,
  },
  {
    id: '8',
    title: 'Haier 1.5 Ton Split AC — 2021',
    price: 72000,
    isNegotiable: true,
    category: 'electronics',
    area: 'Ghazi',
    condition: 'Used',
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    views: 95,
    isFeatured: false,
  },
]

export default function HomePage() {
  return (
    <div>
      <HeroBanner />

      <div className="page-container" style={{ paddingTop: '32px', paddingBottom: '32px' }}>

        {/* Top Banner Ad */}
        <AdBannerSlot type="leaderboard" />

        {/* Categories */}
        <section style={{ marginTop: '36px' }}>
          <CategoryGrid />
        </section>

        {/* Trending Searches */}
        <section style={{ marginTop: '36px' }}>
          <TrendingSearches />
        </section>

        {/* Trending Ads */}
        <section style={{ marginTop: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <h2 className="section-title">🔥 Trending Now</h2>
              <p className="section-subtitle">Most viewed ads in Attock</p>
            </div>
          </div>
          <TrendingAds ads={DUMMY_ADS.sort((a, b) => b.views - a.views).slice(0, 4)} />
        </section>

        {/* Mid Ad Banner */}
        <div style={{ marginTop: '40px' }}>
          <AdBannerSlot type="banner" />
        </div>

        {/* Recent Ads — Mobiles */}
        <section style={{ marginTop: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <h2 className="section-title">📱 Latest Mobiles</h2>
              <p className="section-subtitle">Fresh mobile listings in Attock</p>
            </div>
            <a href="/category/mobiles" style={{
              fontSize: '13px',
              fontWeight: '600',
              color: 'var(--brand-primary)',
              textDecoration: 'none',
              fontFamily: 'DM Sans, sans-serif',
            }}>View All →</a>
          </div>
          <RecentAds ads={DUMMY_ADS.filter(a => a.category === 'mobiles')} />
        </section>

        {/* Recent Ads — Cars */}
        <section style={{ marginTop: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <h2 className="section-title">🚗 Cars for Sale</h2>
              <p className="section-subtitle">Find your next car in Attock</p>
            </div>
            <a href="/category/cars" style={{
              fontSize: '13px',
              fontWeight: '600',
              color: 'var(--brand-primary)',
              textDecoration: 'none',
              fontFamily: 'DM Sans, sans-serif',
            }}>View All →</a>
          </div>
          <RecentAds ads={DUMMY_ADS.filter(a => a.category === 'cars')} />
        </section>

        {/* Recent Ads — Motorcycles */}
        <section style={{ marginTop: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <h2 className="section-title">🏍️ Motorcycles</h2>
              <p className="section-subtitle">Bikes available in Attock</p>
            </div>
            <a href="/category/motorcycles" style={{
              fontSize: '13px',
              fontWeight: '600',
              color: 'var(--brand-primary)',
              textDecoration: 'none',
              fontFamily: 'DM Sans, sans-serif',
            }}>View All →</a>
          </div>
          <RecentAds ads={DUMMY_ADS.filter(a => a.category === 'motorcycles')} />
        </section>

        {/* Bottom Ad Banner */}
        <div style={{ marginTop: '40px' }}>
          <AdBannerSlot type="leaderboard" />
        </div>

        {/* Electronics + Furniture side by side */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          marginTop: '40px',
        }}>
          <section>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <h2 className="section-title">💻 Electronics</h2>
                <p className="section-subtitle">TVs, ACs & more</p>
              </div>
              <a href="/category/electronics" style={{
                fontSize: '13px', fontWeight: '600',
                color: 'var(--brand-primary)', textDecoration: 'none',
                fontFamily: 'DM Sans, sans-serif',
              }}>View All →</a>
            </div>
            <RecentAds ads={DUMMY_ADS.filter(a => a.category === 'electronics')} cols={1} />
          </section>

          <section>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <h2 className="section-title">🛋️ Furniture & Home</h2>
                <p className="section-subtitle">Home essentials</p>
              </div>
              <a href="/category/furniture-home" style={{
                fontSize: '13px', fontWeight: '600',
                color: 'var(--brand-primary)', textDecoration: 'none',
                fontFamily: 'DM Sans, sans-serif',
              }}>View All →</a>
            </div>
            <RecentAds ads={DUMMY_ADS.filter(a => a.category === 'furniture-home')} cols={1} />
          </section>
        </div>

      </div>
    </div>
  )
}
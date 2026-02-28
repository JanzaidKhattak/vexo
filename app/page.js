'use client'

import dynamic from 'next/dynamic'
import Navbar from '../src/components/layout/Navbar'
import Footer from '../src/components/layout/Footer'
import { AuthProvider } from '../src/context/AuthContext'
import { LocationProvider } from '../src/context/LocationContext'
import HeroBanner from '../src/components/home/HeroBanner'
import CategoryGrid from '../src/components/home/CategoryGrid'
import TrendingSearches from '../src/components/home/TrendingSearches'
import AdBannerSlot from '../src/components/home/AdBannerSlot'

export default function RootPage() {
  return (
    <AuthProvider>
      <LocationProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <HeroBanner />
            <div className="page-container" style={{ paddingTop: '32px', paddingBottom: '32px' }}>
              <AdBannerSlot type="leaderboard" />
              <section style={{ marginTop: '36px' }}>
                <CategoryGrid />
              </section>
              <section style={{ marginTop: '36px' }}>
                <TrendingSearches />
              </section>
            </div>
          </main>
          <Footer />
        </div>
      </LocationProvider>
    </AuthProvider>
  )
}
'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { ATTOCK_BOUNDS } from '../constants/attockAreas'

const LocationContext = createContext(null)

export function LocationProvider({ children }) {
  const [locationStatus, setLocationStatus] = useState('checking') 
  // 'checking' | 'attock' | 'outside'
  const [userLocation, setUserLocation] = useState(null)
  const [canAct, setCanAct] = useState(false) // post ad, call etc

  useEffect(() => {
    checkLocation()
  }, [])

  const isInAttockBounds = (lat, lng) => {
    return (
      lat >= ATTOCK_BOUNDS.south &&
      lat <= ATTOCK_BOUNDS.north &&
      lng >= ATTOCK_BOUNDS.west &&
      lng <= ATTOCK_BOUNDS.east
    )
  }

  const checkLocation = async () => {
    setLocationStatus('checking')

    // Step 1: GPS check
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords
          setUserLocation({ lat: latitude, lng: longitude })
          if (isInAttockBounds(latitude, longitude)) {
            setLocationStatus('attock')
            setCanAct(true)
          } else {
            setLocationStatus('outside')
            setCanAct(false)
          }
        },
        async () => {
          // GPS denied — fallback to IP
          await checkByIP()
        }
      )
    } else {
      await checkByIP()
    }
  }

  const checkByIP = async () => {
    try {
      const res = await fetch('https://ipapi.co/json/')
      const data = await res.json()
      if (
        data.city?.toLowerCase().includes('attock') ||
        data.region?.toLowerCase().includes('attock') ||
        (data.latitude && data.longitude &&
          isInAttockBounds(data.latitude, data.longitude))
      ) {
        setLocationStatus('attock')
        setCanAct(true)
      } else {
        setLocationStatus('outside')
        setCanAct(false)
      }
    } catch {
      // API fail — allow by default (don't block users unfairly)
      setLocationStatus('attock')
      setCanAct(true)
    }
  }

  return (
    <LocationContext.Provider value={{
      locationStatus,
      userLocation,
      canAct,
      checkLocation,
    }}>
      {children}
    </LocationContext.Provider>
  )
}

export const useLocation = () => {
  const ctx = useContext(LocationContext)
  if (!ctx) throw new Error('useLocation must be used inside LocationProvider')
  return ctx
}
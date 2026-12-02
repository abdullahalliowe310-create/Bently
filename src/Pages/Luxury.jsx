import React from 'react'
import PageBanner from '../Component/PageBanner'
import LuxuryCars from '../Component/luxuryoo/LuxuryCars'

const Luxury = () => {
  return (
    <div>
        <PageBanner 
                title="Luxury Cars"
subtitle="Explore Luxury. Experience Excellence."
backgroundImage="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80"
                />

                <LuxuryCars />
    </div>
  )
}

export default Luxury
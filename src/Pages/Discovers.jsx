import React from 'react'
import PageBanner from '../Component/PageBanner'
import Discoversoo from '../Component/ourdisco/Discoversoo'

const Discovers = () => {
  return (
    <div>
        <PageBanner 
                title="Discover Our Collection"
subtitle="Explore Luxury Cars Built for Style, Comfort, and Performance."
backgroundImage="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=800&q=80"
                />

                <Discoversoo />
    </div>
  )
}

export default Discovers
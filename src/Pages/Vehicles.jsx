import React from 'react'
import PageBanner from '../Component/PageBanner'
import VehiclePrice from '../Component/price/VehiclePrice'

const Vehicles = () => {
  return (
    <div>
        <PageBanner 
                title="Our Vehicles"
subtitle="Explore Our Premium Collection."
backgroundImage="https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1920&q=80"
                />

                <VehiclePrice />
    </div>

    
  )
}

export default Vehicles
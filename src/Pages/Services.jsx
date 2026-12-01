import React from 'react'
import PageBanner from '../Component/PageBanner'
import Servicesoo from '../Component/Ourservices/Servicesoo'

const Services = () => {
  return (
    <div>
        <PageBanner 
                title="Our Services"
subtitle="Premium Services, Exceptional Experience."
backgroundImage="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=1920&q=80"
                />

                <Servicesoo />
    </div>
  )
}

export default Services
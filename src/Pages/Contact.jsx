import React from 'react'
import PageBanner from '../Component/PageBanner'
import Contactoo from '../Component/ourcon/Contactoo'

const Contact = () => {
  return (
    <div>
        <PageBanner 
                title="Contact Us"
subtitle="We're Here to Help You."
backgroundImage="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80"
                />

                <Contactoo />
    </div>
  )
}

export default Contact
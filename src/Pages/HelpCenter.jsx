import React from 'react'
import PageBanner from '../Component/PageBanner'
import HelpCenteroo from '../Component/help/HelpCenteroo'

const HelpCenter = () => {
  return (
    <div>
        <PageBanner 
               title="Help Center"
subtitle="We're Here to Make Things Easier."
backgroundImage="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1920&q=80"
                />

                <HelpCenteroo />
    </div>
  )
}

export default HelpCenter
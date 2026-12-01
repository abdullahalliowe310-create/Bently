import React from 'react'
import PageBanner from '../Component/PageBanner'
import WhoAreWe from '../Component/about/WhoAreWe'
import MissionVission from '../Component/about/MissionVission'
import WhyChooseUs from '../Component/about/WhyChooseUs'
import OurPromises from '../Component/about/OurPromises'

const About = () => {
  return (
    <div>
        <PageBanner 
         title="About"
    subtitle="Discover the Story Behind Your Favourite Movie Experience."
    backgroundImage="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=80"
        />


        {/* Who Are We */}
        <WhoAreWe />

        {/* Mission And Vission */}
        <MissionVission />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Our Promise */}
        <OurPromises />
    </div>
  )
}

export default About
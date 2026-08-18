import React from 'react'
import Home from './Home'
import AboutUs from './AboutUs'
import ExploreCities from './ExploreCities'
import LatestProperty from './LatestProperty'
import AgentsAndTestimonials from './AgentsAndTestimonials'
import FooterWithCTA from './Footer'

function Layout() {
  return (
    <div>
        <Home/>
        <AboutUs/>
        <ExploreCities/>
        <LatestProperty/>
        <AgentsAndTestimonials/>
        <FooterWithCTA/>
    </div>
  )
}

export default Layout
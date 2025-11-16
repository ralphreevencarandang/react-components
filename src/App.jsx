import React from 'react'
import Carousel from './components/Carousel'
import { Accordion } from './components/Accordion'
import { GradientBackground } from './components/GradientBg'

import { InfiniteStrip } from './components/InfiniteStrip'
import {Navbar} from './components/NavigationBar'
import { NavbarSidebar } from './components/NavigationSideBar'
import { Testimonials } from './components/Testimonials'
import TimeCountdown from './components/TimeCountdown'
import Flipbox from './components/Flipbox'
import ImageCarousel from './components/ImageCarousel'

const App = () => {
  return (
    <div>
     

    {/* <Accordion/> */}
    <Carousel/>
    {/* <GradientBackground/> */}
 
    {/* <Navbar/> */}
    {/* <InfiniteStrip/> */}
    {/* <NavbarSidebar/> */}
      {/* <Testimonials/> */}
      {/* <TimeCountdown/> */}
      {/* <Flipbox/> */}
      <ImageCarousel/>

    </div>
  )
}

export default App

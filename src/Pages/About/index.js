import React from 'react'
import { AboutSection } from './AboutSection'
import { AboutHeroSection } from './AboutHeroSection'
import { ContactSection } from '../Contact/ContactSection'

export const About = () => {
  return (
    <div className='aboutContainer'>
        <AboutHeroSection/>
        <AboutSection/>
        {/* <ContactSection/> */}
    </div>
  )
}

import React from 'react'
import { ContactHeroSection } from './ContactHeroSection'
import { ContactSection } from './ContactSection'
import "./index.css";

export const Contact = () => {
  return (
    <div className='contactContainer'>
        <ContactHeroSection/>
        <ContactSection/>
    </div>
  )
}

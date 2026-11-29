import React from 'react'
import { ServicesHeroSection } from './ServicesHeroSection'
import { ServiceSection } from './ServiceSection';
import "./index.css";

export const Services = () => {
  return (
    <div className='serviceContainer'>
        <ServicesHeroSection/>
        <ServiceSection/>
    </div>
  )
}

import React from 'react';
import "./index.css";
import { HomeHeroSection } from './HomeHeroSection';
import { AboutSection } from '../About/AboutSection';
import { ServiceSection } from '../Services/ServiceSection';
import { HomeServices } from './HomeServices';
import { ProjectSection } from '../Projects/ProjectSection';
import { ContactSection } from '../Contact/ContactSection';

export const Home = () => {
  return (
    <div className='homeContainer'>
      <HomeHeroSection/>
      <AboutSection/>
     <HomeServices/>
     <ProjectSection/>
     <ContactSection/>
    </div>
  )
}

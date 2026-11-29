import React from 'react'
import { ProjectHereSection } from './ProjectHereSection'
import { ProjectSection } from './ProjectSection'

export const Projects = () => {
  return (
    <div className='projectContainer'>
        <ProjectHereSection/>
        <ProjectSection/>
    </div>
  )
}

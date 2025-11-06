import React from 'react'
import AboutUsRight from '../Components/AboutUs/AboutUsRight'
import AboutUsLeft from '../Components/AboutUs/AboutUsLeft.jsx'

function AboutUs() {
  return (
    <section className='flex justify-center items-center min-h-screen flex-wrap'>
        <AboutUsLeft/>
        <AboutUsRight/>
    </section>
  )
}

export default AboutUs
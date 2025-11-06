import React from 'react'
import AboutUsDataSectionCard from './AboutUsDataSectionCard'

function AboutUsDataSection() {
  return (
    <div className='w-full  relative  border-black justify-center flex'>
        <div className=" absolute top-0 left-0"><AboutUsDataSectionCard/></div>
        <div className=" "><AboutUsDataSectionCard/></div>
        <div className=" absolute top-0 right-0"><AboutUsDataSectionCard/></div>

    </div>
  )
}

export default AboutUsDataSection
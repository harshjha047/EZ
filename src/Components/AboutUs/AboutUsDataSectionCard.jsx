import React from 'react'
import { src } from '../Source'

function AboutUsDataSectionCard() {
  return (
    <div className='flex justify-center items-center shadow-lg flex-col gap-3 rotate-12 bg-cover bg-center bg-no-repeat h-40 w-40  '
    style={{backgroundImage:`url("${src.card}")`}}>
        <h1 className='text-5xl'>10+</h1>
        <p className='text-[#F15D2B]'>hello</p>
        
    </div>
  )
}

export default AboutUsDataSectionCard
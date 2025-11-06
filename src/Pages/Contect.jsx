import React from 'react'
import ContectForm from '../Components/Contect/ContectForm'

function Contect() {
  return (
    <section className='h-screen border border-black w-full flex justify-evenly items-center'>
        <article className='md:block hidden'>
            Whether you have an idea, a question, or simply want <br /> to explore how V can work together, V’re just a <br /> message away. <br /> Let’s catch up over coffee. <br /> Great stories always begin with a good conversation
        </article>
        <ContectForm/>
        
    </section>
  )
}

export default Contect
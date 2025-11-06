import React, { useState } from 'react'
import toast from 'react-hot-toast'

function ContectForm() {
    const init ={
        name:"",
        email:"",
        phone:"",
        message:"",
    }
    const [data,setData]=useState(init)
    const {name,email,phone,message}=data
    const handleChange=(e)=>{
        const {name,value}=e.target
        setData({...data,[name]:value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        toast.success("Form Submitted")
        console.log(data);
        
    }

  return (
    <form className='md:w-[35vw] w-full p-2 flex flex-col gap-8' onSubmit={handleSubmit}>
       <section className='w-full flex justify-center gap-2 flex-col items-center'>
         <h1 className='text-3xl halant'>Join the Story</h1>
        <p>Ready to bring your vision to life? Let’s talk.</p>
       </section>
       <section className='w-full flex flex-col gap-5'>
        <input name='name' onChange={handleChange} value={name} type="text" placeholder='Your name*' required className='w-full p-2'/>
        <input name='email' onChange={handleChange} value={email} type="email" placeholder='Your email*' required className='w-full p-2'/>
        <input name='phone' onChange={handleChange} value={phone} type="text" placeholder='Phone*' required className='w-full p-2'/>
        <textarea name='message' onChange={handleChange} value={message} required  className='resize-none h-[20vh] w-full p-2' placeholder='Your message' id=""></textarea>
        <button type='submit' className='p-2 rounded-full bg-[#f15d2b] text-[white]'>Submit</button>
       </section>
       <section className='flex gap-3 text-[#f15d2b] w-full justify-center'>
        <span>vernita@varnanfilms.co.in</span> 
        <span className=' block h-5 border border-[#f15d2b]'></span>
        <span>+91 98736 84567</span>
       </section>
    </form>
  )
}

export default ContectForm
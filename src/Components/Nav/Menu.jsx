import React from 'react'
import { Link } from 'react-router-dom'
import { src } from '../Source'

function Menu() {
  return (
    <section className='md:static absolute md:w-auto w-[50%] md:bg-transparent md:flex-row left-0 flex flex-col top-2 bg-white p-6 justify-center items-center gap-4'>
        <Link to={""} className=" text-sm">Services</Link>
        <Link to={""} className=" text-sm">Their Stories</Link>
        <Link to={"/about"} className=" text-sm">Our Story</Link>
        <Link to={""} className=" text-sm">Varnan</Link>
        <Link to={"/contect"} className=" text-sm bg-[#f15d2b] text-[#fff] flex gap-1 justify-center items-center p-2 rounded-full">Let’s Talk <img src={src.mail} className='h-5' alt="" /></Link>
    </section>
  )
}

export default Menu
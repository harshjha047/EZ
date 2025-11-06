import React, { useState } from 'react'
import { src } from '../Source'
import Menu from './Menu';

function NavBar() {
  const [menuBtn,setMenuBtn]=useState(false)
  console.log(menuBtn);
  
  return (
    <nav className='w-full flex justify-end h-[10vh] border items-center px-4 fixed top-0'>
      <section className='flex gap-4 items-center'>
        {menuBtn&&<Menu/>}
        <button className='border h-6 w-9 bg-cover bg-center bg-no-repeat  ' style={{backgroundImage:`url("${menuBtn?src.open:src.menu}")`}} onClick={()=>{setMenuBtn(!menuBtn)}}></button>
      </section>
    </nav>
  )
}

export default NavBar
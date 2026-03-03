import React from 'react'
import { Link } from 'react-router-dom'


const NavBar = () => {
  return (
    <div className='w-screen h-19.5 bg-gradient-to-r from-violet-200 to-pink-200 flex items-center justify-around'>
        <div className='w-[18%] h-full flex items-center justify-center font-extrabold text-4xl italic '>LOGO</div>
        <ul className='w-[45%] h-full flex items-center justify-between text-[20px] font-mono'>
            <li className='px-4 hover:underline capitalize'><Link to={"/home"}>home</Link></li>
            <li className='px-4 hover:underline capitalize'><Link to={"/about"}>about</Link></li>
            <li className='px-4 hover:underline capitalize'><Link to={"/projects"}>projects</Link></li>
            <li className='px-4 hover:underline capitalize'><Link to={"/contact"}>contacts</Link></li>
        </ul>
        <button className='px-8 py-2 bg-pink-300 rounded-lg  '><Link to={"/login"}>Login</Link></button>
        
    </div>
  )
}

export default NavBar
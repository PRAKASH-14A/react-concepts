import React from 'react'
import NavBar from './NavBar'
import { Outlet } from 'react-router-dom'

const MainPage = () => {
  return (
    <div>
        <NavBar/>
        <Outlet/>
    </div>
  )
}

export default MainPage
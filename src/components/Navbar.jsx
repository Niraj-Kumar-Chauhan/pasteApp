import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div className='flex flex-row  place-content-evenly navbar'>
        <NavLink
        to={"/"}
        >
            Home
        </NavLink>

        <NavLink
        to={"/pastes"}
        >
            pastes
        </NavLink>
    </div>
  )
}

export default Navbar
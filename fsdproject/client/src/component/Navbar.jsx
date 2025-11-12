import React from 'react'
import { link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <div>
      <link to="/">Home</link>
        <link to="/about">AboutUs</link>
        <link to="/contact">ContactUs</link>
        <link to="/login">Login</link>
        <link to="/register">Register</link>
    </div>
  )
}

export default Navbar

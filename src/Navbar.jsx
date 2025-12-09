import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <div className='Navbar'>
       <div className="logo-section">
            <span className="logo-icon">🌱</span>
            <p className='Company-Name'> H.S.P.G Agro </p>
          </div>
      <div className='subNavbar'>
        <Link to={'/'}>Home</Link>
        <Link to={'companyinfo'}>About Us</Link>
        {/* <Link to={'contact'}>Contact</Link> */}
        <Link to={'profile'}>Login</Link>
    </div>
    </div>
  )
}

export default Navbar
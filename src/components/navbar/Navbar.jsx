import React, {useState} from 'react'
import './navbar.css'
import { NavLink } from 'react-router-dom'
import log from '../../assets/log.png'
import { GiHamburgerMenu } from 'react-icons/gi'
import { FaTimes } from 'react-icons/fa'


const Navbar = () => {
  const [click, setClick] = useState(false)
  const handleClick = () => setClick(!click)
  return (
    <div className="navbar">
        <div className="nav-container">
        <div className="nav-logo">
          <img src={ log } alt="" />
        </div>
        <div className="nav-links">
          <ul className= {click ? 'nav-list active': 'nav-list'}>
            <li className="navItem">
              <NavLink to='/' activeClassName='active-link'>Home</NavLink>
            </li>
            <li className="navItem">
              <NavLink to='/talkingElon' activeClassName='active-link'>Talking Elon</NavLink>
            </li>
            <li className="navItem">
              <NavLink to='/marsMission' activeClassName='active-link'>Mars Mission</NavLink>
            </li>
            <li className="navItem">
              <NavLink to='/marsBase' activeClassName='active-link'>Mars Base</NavLink>
            </li>
            <li className="navItem">
              <NavLink to='/ecosystem' activeClassName='active-link'>Ecosystem</NavLink>
            </li>
            <li className="navItem">
              <NavLink to='/explority' activeClassName='active-link'>Explority</NavLink>
            </li>
          </ul>
        </div>
        <i className="hamburger" onClick={handleClick}>
         {click ? (<FaTimes />) : (<GiHamburgerMenu />)} 
        </i>
        
      </div>
    </div>
  )
}

export default Navbar
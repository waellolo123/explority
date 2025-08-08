import React from 'react'
import './ecosystemNav.css'
import { NavLink } from 'react-router-dom'


const EcosystemNav = () => {
  return (
    <div className='ecosystemNav'>
          <div className="ecoNav">
          <ul>
            <li><NavLink to='/whitePaper' className='ecoLink' activeClassName='active-subLink'>White paper</NavLink></li>
            <li><NavLink to='/roadmaps' className='ecoLink'>Road Maps</NavLink></li>
            <li><NavLink to='/spacePay' className='ecoLink'>Space Pay</NavLink></li>
            <li><NavLink to='/staking' className='ecoLink'>Staking</NavLink></li>
            <li><NavLink to='/nftArt' className='ecoLink'>NFT Art</NavLink></li>
          </ul>
          </div>
    </div>
  )
}

export default EcosystemNav
import React from 'react'
import EcosystemNav from '../../components/ecosystemNav/EcosystemNav'
import Navbar from '../../components/navbar/Navbar'
import './staking.css'


const Staking = () => {
  return (
    <div className='staking'>
      <Navbar />
      <EcosystemNav />
      <div className="staking-container">
        <h1 className="staking-title">STAKING</h1>
      </div>
    </div>
  )
}

export default Staking
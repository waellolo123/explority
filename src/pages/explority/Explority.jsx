import React from 'react'
import Footer from '../../components/footer/Footer'
import Help from '../../components/help/Help'
import Navbar from '../../components/navbar/Navbar'
import './explority.css'


const Explority = () => {
  return (
    <div className='explority'>
      <Navbar />
      <div className="explority-container">
        <Help />
      </div>
     <Footer />
    </div>
  )
}

export default Explority
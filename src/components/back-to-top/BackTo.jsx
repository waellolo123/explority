import React from 'react'
import './backTo.css'
import { useState, useEffect } from 'react'


const BackTo = () => {
  
  const [back, setBack] = useState(false);
  useEffect (() => {
    window.addEventListener('scroll', () =>{
        if (window.scrollY > 100) {
            setBack(true)
        } else {
            setBack(false)
        }
    })
  }, [])

  const scrollUp = () => {
    window.scrollTo ({
        top:0,
        behavior: "smooth"
    })
  }
  
  return (
      <div className='BackTo'>
        {back && (
            <button className='backButton' onClick={scrollUp}>^</button>
        )}
    </div>
  )
}

export default BackTo
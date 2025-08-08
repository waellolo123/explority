import React from 'react'
import './footer.css'
import explor from '../../assets/log.png'
import { Link } from 'react-router-dom'
import { FaTelegram } from 'react-icons/fa'
import { BsTwitter } from 'react-icons/bs'
import { BsFacebook } from 'react-icons/bs'

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-container">
          <div className="footContainer">
            <div className="foot-top-section foot-top-imgCont">
              <img src={explor} alt="" className='foot-top-img'/>
              <div className="footer-socials">
          <li > <Link to='@ExplorityNews' className="footer-icon"><FaTelegram /></Link></li>
          <li > <Link to='https://twitter.com/Explority_Space' className="footer-icon"><BsTwitter /></Link></li>
          <li > <Link to='https://www.facebook.com/Explority-110944468279108/' className="footer-icon"><BsFacebook /></Link></li>
          </div>
           <h3 className="foot-bottom-title">&copy; Explority is your source for mobile Entertainment</h3>
           <h2 className="bottomContainer-title">produced by "<span className='bottomTitle-span'>Sweet Code Tunisia</span>" 2022</h2>
            </div>
            <div className="foot-top-section foot-top-special">
            <h5 className="foot-top-titleSm"><Link to='/' className='footer-links'>home</Link></h5>
            <h5 className="foot-top-titleSm"><Link to='/talkingElon' className='footer-links'>Talking Elon</Link></h5>
            <h5 className="foot-top-titleSm"><Link to='/marsMission' className='footer-links'>Mars Mission</Link></h5>
            <h5 className="foot-top-titleSm"><Link to='/marsBase' className='footer-links'>Mars Base</Link></h5>
            <h5 className="foot-top-titleSm"><Link to='/ecosystem' className='footer-links'>Ecosystem</Link></h5>
            <h5 className="foot-top-titleSm"><Link to='/explority' className='footer-links'>Explority</Link></h5>
            </div>
            <div className="foot-top-section">
            <h3 className="foot-top-title">Team</h3>
            <h5 className="foot-top-titleSm">•	BEN KHALIFA: CEO Explority.</h5>
            <h5 className="foot-top-titleSm">•	C. BEN MASSOUD: CMO Explority</h5>
            <h5 className="foot-top-titleSm">•	O. SAAFI Community Manager</h5>
            <h5 className="foot-top-titleSm">•	R. WINKLER: Chief of Staff</h5>
            <h5 className="foot-top-titleSm">•	Deep: CSO Explority</h5>
            <h5 className="foot-top-titleSm">•	SABRIN BEN AMOR: Financial Expert</h5>
            <h5 className="foot-top-titleSm">•	HERODOT STUDIO: Development & Grafick Design</h5>
            <h5 className="foot-top-titleSm">•	WAEL LATRACHE: Web Development & Graphic Design</h5>
            </div>
          </div>
          
        </div>
    </div>
  )
}

export default Footer
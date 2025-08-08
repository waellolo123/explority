import React from 'react'
import EcosystemNav from '../../components/ecosystemNav/EcosystemNav'
import Navbar from '../../components/navbar/Navbar'
import './roadMaps.css'
import nft1 from '../../assets/astr1.jpg'
import nft2 from '../../assets/elon2.jpg'
import nft3 from '../../assets/dev.jpeg'
import nft4 from '../../assets/fantasy.jpg'
import nft5 from '../../assets/man1.jpg'
import front from '../../assets/galaxie.png'
import back from '../../assets/galaxie.jpg'
import Particles from '../../components/Particles'


const RoadMaps = () => {
  return (
    <div className='roadMaps'>
      <Navbar />
      <EcosystemNav />
      <img src={front} alt="" className='front'/>
      <img src={back} alt="" className='back'/>
      <div className="slider">
       {/* <Particles /> */}
        <div className="slide">
          <div className="st">
            <h3 className="st-number">1</h3>
            <h2 className='st-title'>Launch Website</h2>
          </div>
          <div className="st">
          <h3 className="st-number">2</h3>
          <h2 className='st-title'>Launch WhitePaper</h2>
          </div>
          <div className="st">
          <h3 className="st-number">3</h3>
          <h2 className='st-title'>Launch Casual App "Talking Elon 1.0"</h2>
          </div>
          <div className="st">
          <h3 className="st-number">4</h3>
          <h2 className='st-title'>Launch SpacePay (Spay) Smart-contarct on BNB CHAIN</h2>
          </div>
          <div className="st">
          <h3 className="st-number">5</h3>
          <h2 className='st-title'>CERTIC Audit</h2>
          </div>
          <div className="st">
          <h3 className="st-number">6</h3>
          <h2 className='st-title'>Start Stacking pool "Mars Pool"</h2>
          </div>
          <div className="st">
          <h3 className="st-number">7</h3>
          <h2 className='st-title'>The 1 Million $ Mars Mission - Mission Mars 1</h2>
          </div>
          <div className="st">
          <h3 className="st-number">8</h3>
          <h2 className='st-title'>Lanch NFT Serie Celebrities</h2>
          </div>
          <div className="st">
          <h3 className="st-number">9</h3>
          <h2 className='st-title'>Launch limited NFT Serie UFO</h2>
          </div>
          <div className="st">
          <h3 className="st-number">12</h3>
          <h2 className='st-title'>Entry of the first Talking quest on Mars colony</h2>
          </div>
          <div className="st">
          <h3 className="st-number">13</h3>
          <h2 className='st-title'>Start of Elon Show</h2>
          </div>
          <div className="st">
          <h3 className="st-number">14</h3>
          <h2 className='st-title'>Update Talking Elon 2.0</h2>
          </div>
          <div className="st">
          <h3 className="st-number">15</h3>
          <h2 className='st-title'>ERC20 bridging</h2>
          </div>
          <div className="st">
          <h3 className="st-number">16</h3>
          <h2 className='st-title'>Listing SpacePay on CoinGeko and <br />
          CoinMarketCap</h2>
          </div>
          <div className="st">
          <h3 className="st-number">17</h3>
          <h2 className='st-title'>Enable trustwallet and Metamask <br /> Wallet SpacePay Logo</h2>
          </div>
          <div className="st">
          <h3 className="st-number">18</h3>
          <h2 className='st-title'>Start of Elon-Mars Shop-X2</h2>
          </div>
          <div className="st">
          <h3 className="st-number">19</h3>
          <h2 className='st-title'>Entry of the Second Guest on Mars Colony</h2>
          </div>
          <div className="st">
          <h3 className="st-number">20</h3>
          <h2 className='st-title'>Launch NFT Serie</h2>
          </div>
          <div className="st">
          <h3 className="st-number">21</h3>
          <h2 className='st-title'>Launch of Mars Base Beta 1.0</h2>
          </div>
          <div className="st">
          <h3 className="st-number">22</h3>
          <h2 className='st-title'>Initial Partnership announcements</h2>
          </div>
          <div className="st">
          <h3 className="st-number">23</h3>
          <h2 className='st-title'>Announcement of major strategic <br /> partnership/exchange to bring Explority to the next
          <br /> level, making SpacePay accessible to the masses.</h2>
          </div>
          </div>
        </div>
        <h1 className='roadMap-title'>More details will be provided closer to the time.</h1>
           
     </div>
  )
}

export default RoadMaps
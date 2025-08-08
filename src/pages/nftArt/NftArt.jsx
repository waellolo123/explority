import React from 'react'
import EcosystemNav from '../../components/ecosystemNav/EcosystemNav'
import Navbar from '../../components/navbar/Navbar'
import './nftArt.css'
import nftImg from '../../assets/nft1.png'
import celebre from '../../assets/celebrity.jpg'
import trolll from '../../assets/troll.jpg'
import uffo from '../../assets/ufo2.jpg'


const NftArt = () => {
  return (
    <div className='nftArt'>
      <Navbar />
      <EcosystemNav />
      <div className="nftArt-container">
        <div className="nftArt-containerTop">
        <div className="nftArt-left">
          <div className="left-above">
          <p className="nftArt-firstPara">Non-fungible tokens <span className='nft-span'> (NFTs) </span>are undeniably a huge step forward in the realm of cryptocurrency. These crypto assets have proven to be a great substitute for digital collectibles. They mostly depict real-world goods like movies, art, music, and video games.
          </p>
          <p className="nftArt-secondPara">
           Because they cannot be reproduced or swapped for identical quantities, NFTs are ideal for identity management. They may, however, be used for a wide range of transactions, including the selling of digital art and money. Non-fungible tokens provide more authenticity, greater immutability, and easy validation of ownership, in addition to unmatched safety and security. As a result, numerous experts recommend incorporating NFTs into business goals such as raising financing, promoting exclusive content, creating value, and improving brand recognition.
           </p>
           </div>
        </div>
        <div className="nftArt-right">
          <img src={nftImg} alt="nft" className='nftImg'/>
        </div>
      </div>
           <p className="nftArt-thirdPara">
          The evening adventure at Explority NFT begins with the casual EMPEROR ELON and his talking Show. There, users can win or buy several varieties of NFTs.
          </p>
          <button className="nftArt-btn">Read more about NFT</button>
          {/* bottom container  */}
          <div className="nftArt-containerBottom">
          <div className="nfts-section">
          <div className="nft-sec">
            <div className="sec-left">
            <h3 className='sec-leftTitle'>Celebrities Series</h3>
            <p className="sec-leftPara">Following the launch of the Mars expedition using the CASUAL app "Talking Elon," the first NFT series will be available for purchase or drawing.
            This is a limited edition in which 69 nominees for the first Mars expedition in 2029 are published for the first time. Earthlings must either solve the secret combinations within the Elon Talking App or be registered in the series' Whitelist to obtain one of these rarities. Of course, the exact release date will be communicated in due course.
            </p>
            </div>
            <div className="sec-right"><img src={celebre} alt="" /></div>
          </div>
          <div className="nft-sec">
            <div className="sec-left">
            <h3 className='sec-leftTitle'>UFO Series</h3>
            <p className="sec-leftPara">The Emperor has already ordered all future Martians that they must have at least one NFT in order to fight Trolls later on. Weapons and space items designed specifically for the Mars environment can be purchased and earned. Some were made before Mars was warmed by nuclear weapons and so became radioactive. These are also uncommon and must be handled with caution when found in the Wallet.
            </p>
            </div>
            <div className="sec-right"><img src={uffo} alt="" /></div>
          </div>
          <div className="nft-sec">
            <div className="sec-left">
            <h3 className='sec-leftTitle'>Trolls Series</h3>
            <p className="sec-leftPara">The president of the nation's central bank cloned 4200 Trolls in a mysterious cloning lab and later despatched them to attack the new Mars Base 1. Trolls are appearing from the other side in greater numbers and speed in the later stages. Improve your UFO NFTs to catch more Trolls NFTs and use them later in the challenge mode.
            </p>
            </div>
            <div className="sec-right"><img src={trolll} alt="" /></div>
          </div>
        </div>
          </div>
      </div>
    </div>
     


  )
}

export default NftArt
import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import './ecosystem.css'
import EcosystemNav from '../../components/ecosystemNav/EcosystemNav'
import security from '../../assets/security.jpg'
import zazou from '../../assets/zaza.jpg'
import ziziz from '../../assets/zizi.jpg'
import Footer from '../../components/footer/Footer'
import Slide from 'react-reveal/Slide';




const Ecosystem = () => {
  return (
    <div className='ecosystem'>
      <Navbar />
      <EcosystemNav />    
      <div className="ecosystem-container1">
        {/* top section  */}
        <div className="ecosystem-topSection">
          <Slide bottom>
          <h2 className="ecosystemTop-title">Backg<span className='ecosystem-topSp'>round</span></h2>
          </Slide>
          <Slide right>
          <p className="ecosystemTop-para">Today, it is critical to construct a security monitoring system where project developers may discover financial and design solutions outside of the pricey and harsh circumstances of institutions. However, a critical component of this simulation is the creation of a secure blockchain system that can subsequently be applied on Mars, which is more than just science fiction. EXPLORITY envisions a future ecosystem in which people, entrepreneurs, and organizations may explore ideas, concepts, and projects even if they lack the necessary skills or non-financial resources to make them a reality. The Explority ecosystem connects project creators, allowing them to exchange and borrow ideas as well as financial resources.</p>
          </Slide>
        </div>
      </div>
      {/* bottom section  */}
      <div className="ecosystem-container2">
        <div className="ecosystem-bottomSection">
          <div className="ecosystem-sec">
            <Slide bottom>
            <div className="ecosystem-left">
              <h2 className="ecosystem-leftTitle">Why BNB Chain :</h2>
              <p className="ecosystem-leftPara">Through interoperability, the blockchain solution of the world's largest crypto exchange, Binance, allows users to enjoy fast and cheap transactions while also fully utilizing Ethereum applications such as MetaMask wallet. The compatibility of the BNB Chain with Ethereum allows programmers to use the same code on both chains without restriction. This is accomplished by incorporating the Ethereum Virtual Machine (EVM). This simplifies the transition from Ethereum to BNB Chain.
              De's open-source culture is one advantage that comes into play here. The source codes of large decentralized applications on Ethereum are open and can be freely transferred to BNB Chain. As a result, many well-known decentralized applications have been created as modified copies on BNB Chain in a very short period of time and are now very popular. The cryptocurrencies bound in the various smart contracts on BNB Chain also support this. However, it is important to note that the SpacePpay contract will soon be extended to the Ethereum network, where it will benefit from the network's innovative and decentralized capabilities. Other chains, particularly VeChain and Polygon, will be added.
              </p>
              <div className="orange-line"></div>
            </div>
            </Slide>
            <div className="ecosystem-right">
              {/* <img src={security} alt="" /> */}
            </div>
          </div>
          <div className="ecosystem-sec">
            <Slide bottom>
          <div className="ecosystem-right">
              {/* <img src={zazou} alt="" /> */}
            </div>
            <div className="ecosystem-left">
              <h2 className="ecosystem-leftTitle">Community</h2>
              <p className="ecosystem-leftPara">Explority introduces a completely new and unprecedented community building system in which the community will be actively at the centre of the entire ecosystem, beginning with the Casual Talking Elon app, in which community members and fans produce and publish entertainment shows themselves. Video recordings can be made using the app itself. Of course, these can be animated with music backgrounds, casual conversations with the main character Elon, and new celebrity characters. Our goal is to establish a community trend and recognize the top producers. Of course, all images and videos will be free to use for the community, with no copywrite restrictions. Furthermore, the Mars Show is a community activity based on a component of the ecosystem. Every viewer will have the opportunity to participate in the various challenges. Through participation in the live games and lotteries, 80 percent of the Show's revenue will be returned to the community.
              </p>
              <div className="orange-line"></div>
            </div>
            </Slide>
          </div>
          <div className="ecosystem-sec">
            <Slide bottom>
            <div className="ecosystem-left">
              <h2 className="ecosystem-leftTitle">Awarding System Add to Earn</h2>
              <p className="ecosystem-leftPara">Members of our Mars Community who follow us on Telegram and other social media platforms will be hired as Mars smugglers, with Explority paying them. The idea behind this system is to invite friends who want to be smuggled to Mars in exchange for a reward.
              As we strive to incentivize our growing community, all you need to do as a Mars Smuggler is send a link to our Telegram group to your friends. When a friend lands on Mars and is checked by our alien bot Hesperian 1, you can add their name and earn SpacePay. SPACEPAY will be converted from points. As you can see, inviting your friends to join us is easy and rewarding! In addition, if you successfully invite 686 people, you will receive an additional reward of 686 SPAY. The new Mars Emperor will lavishly reward the top 100 Mars Smugglers.
              </p>
              <div className="orange-line"></div>
            </div>
            </Slide>
            <div className="ecosystem-right">
              {/* <img src={ziziz} alt="" /> */}
            </div>
          </div>
        </div>
     <Footer />
      </div>
      {/* end bottom section  */}
    </div>
  )
}

export default Ecosystem
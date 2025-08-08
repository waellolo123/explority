import React from 'react'
import './spacePay.css'
import Navbar from '../../components/navbar/Navbar'
import EcosystemNav from '../../components/ecosystemNav/EcosystemNav'
import bnb from '../../assets/bnb-chain.png'
import { GiPayMoney } from 'react-icons/gi'
import {FaWallet} from 'react-icons/fa'
import {MdPeopleAlt} from 'react-icons/md'
import {GiMoneyStack} from 'react-icons/gi'
import Slide from 'react-reveal/Slide';



const SpacePay = () => {
  return (
    <div className='spacePay'>
      <div className="spacePay-container1">
      <Navbar />
      <EcosystemNav />
       <div className="spacePay-content">
        <Slide left>
        <div className="spacePay-left">
          <img src={bnb} alt="" />
        </div>
        </Slide>
        <div className="spacePay-right">
          <h2 className="spaceRight-title">Cryptoasset SpacePay</h2>
          <p className="spaceRight-para">SpacePay is a utility token based on the BNB-Chain that can be used to play a variety of games in the Explority ecosystem. Spacey will offer numerous income options.
          Holders can receive prizes by investing their tokens, partaking in games, and other forms of entertainment. Gamers and spectators will be able to earn SpacePay by participating in various Martian universe games and user-generated content programs.
          Our goal with SpacePay Shards is to innovatively and excitingly match the incentives between the Explority Community and project developers. We want SpacePay to be the first game that players totally control and run. This opens up a whole new universe of possibilities, but it should be treated with caution. Projects that utilized the label "decentralized" were previously secretly abandoned and prohibited. The transition to a completely autonomous organization will be gradual over time. The Mars Treasury will be operational in 2022, and the community will get 
          a portion of Explority's earnings.
          </p>
        </div>
       </div>
      </div>
      <div className="spacePay-container2">
        <Slide bottom>
        <h2 className="cont2-title">Staking and Mars Pool</h2>
        <p className="cont2-para"> <span className='cont2-span'>Staking ,</span> because of its high interest rates, might be an excellent option to produce passive income using SPACEPAY. Before you begin, it is critical to understand how crypto currency staking works.
        A user must first own SPACEPAY before they may stake it. The  may then decide how much to stake, and the SPACEPAY tokens stay in their control even after they has staked them.
        The user wagers their chips and has the option to uncommit them later if they choose to redeem them. They must stake chips for a set amount of time, which in the Mars Pool is exactly 15 days.
        Once SpacePay Hodler understands the process, it becomes simple. And here is a step-by-step guide to staking SpacePay.
        </p>
        </Slide>
        <div className="cont2-middle">
         <Slide bottom> 
        <div className="middle-container">
          <div className="middle-card">
           <i className='middle-icon'><GiPayMoney /></i>
           <p className="middle-para">1- Purchase or Earn SpacePay </p>
          </div>
          <div className="middle-card">
           <i className='middle-icon'><FaWallet /></i>
           <p className="middle-para">2- SpacePay is now available in your Wallet </p>
          </div>
          <div className="middle-card">
           <i className='middle-icon'><MdPeopleAlt /></i>
           <p className="middle-para">3- With a single click, join the Staking pool on the Explority website. </p>
          </div>
          <div className="middle-card">
           <i className='middle-icon'><GiMoneyStack/></i>
           <p className="middle-para">4- When the Mars Pool is unlocked after 15 days, Staker can unstake his SpacePay money.</p>
          </div>
        {/* <img src={scfi} alt="" className="cont2-img"/> */}
          </div>  
          </Slide>
          <Slide right>
          <p className="spacePay-container2-para">
          •	The main advantage of the deployment is that thanks to a 25% staking APR, SpacePay Hodler can earn more tokens and so continuously increase their supply. It has the potential to be a very profitable method to invest money, and all you need is SpacePay. On the Long term, the ecosystem we're constructing will all rely on the token and have several reward layers based on stake, holding, and community engagement (yes, community members may earn by being big in the community, not only whales will benefit, since we're always community first). <br />
          •	Depending on how much you play and participate in the Entertainment Activities. <br />
          •	Staking will provide a multiplier on revenue rewards, early access to new features, and greater discounts. <br />
          •	Holders will receive discounts and prizes based on their Supply status. <br />
          •	We have special plans for buybacks once we reach our revenue targets. <br />
          •	When you should or should not stake SpacePay. <br />
          •	If you have SpacePay that you can stake and you do not intend to exchange it in the near future, you should do so. It doesn't involve any effort on your part, and you'll be earning extra SpacePay as a result. <br />
          •	There are a few staking risks to be aware of: <br />
          •	Cryptocurrency prices are volatile and can drop rapidly. If the value of your staked assets falls dramatically, the loss may outweigh any interest you earn on them. <br />
          •	Staking may necessitate locking up your coins for a set period of time. <br /> During that time, you are unable to do anything with your staked assets, such as sell them. <br />
          •	If you want to unstake your cryptocurrency, you may have to wait 15 days. 
          </p>
          </Slide>
        </div>
        <div className="spacePay-container3">
          <p className="spacePay-container3-para">

          </p>
        </div>
      </div>
    </div>
  )
}

export default SpacePay
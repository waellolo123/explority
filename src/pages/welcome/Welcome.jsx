import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import Footer from '../../components/footer/Footer'
import './welcome.css'
import Slide from 'react-reveal/Slide';
import Flip from 'react-reveal/Flip';
import appll from '../../assets/apple.png'
import googg from '../../assets/goog.png'
import firstA from '../../assets/AstroPic1.png'
import firstA2 from '../../assets/AstroPic2.png'
import firstA3 from '../../assets/Astropic3.png'
import firstA4 from '../../assets/AstroPic4.png'
import game1 from '../../assets/Marsbase.jpg'
import game2 from '../../assets/MarsShow.png'
import game3 from '../../assets/Mars Mission.jpg'
import {Link} from 'react-router-dom'
import { FaTelegram } from 'react-icons/fa'
import { BsTwitter } from 'react-icons/bs'
import { BsFacebook } from 'react-icons/bs'
import {FaHeart} from 'react-icons/fa'
import {BsCalendar2WeekFill} from 'react-icons/bs'
import {ImPriceTags} from 'react-icons/im'
import {GiBlackFlag} from 'react-icons/gi'
import {GiChewedSkull} from 'react-icons/gi'
import {RiSpaceShipFill} from 'react-icons/ri'
import {SiSpringsecurity} from 'react-icons/si'
import {GiRingedPlanet} from 'react-icons/gi'
import BarChart from '../../components/charts/BarChart';
import PieChart from '../../components/charts/PieChart';
import BartChart2 from '../../components/charts/BartChart2';
import space from '../../assets/spaceShip.jpg'
import character from '../../assets/3d1.jpg'
import blockchainn from '../../assets/blockchain2.png'
import man from '../../assets/man1.jpg'
import mann from '../../assets/man2.jpg'
import woman from '../../assets/wom1.jpg'
import womann from '../../assets/wom2.jpg'
import moi from '../../assets/moi.png'
import Particles from '../../components/Particles'



const welcome = () => {
  return (
    <div className='welcome'>
      <Particles />
      <Navbar />
      <div className="welcome-container">
        <div className="welcome1">
            <div className="welcome1-top">
            <h2 className="welcome1-title">Welcome To Explority</h2>
            <p className="welcome1-para">Your Source For Mobile Entertainment</p>
            <button className="welcome1-button"><Link to='/explority' style={{color:'inherit'}}>Meet Explority</Link></button>
            </div>
            <div className="welcome1-bottom">
            <Slide bottom>
                  <p className="welcome1-para1"><span className='welcome1-spanPara1'> ELON</span> had gradually opened his lounge to numerous prominent guests. His insightful guests will assist him to build his one-of-a kind colony on Mars!
                  This secret mission is about establishing the first colony on Mars and populating it by taking the first humans up there. Of course, we won't take 10 billion people to Mars, otherwise, we'll have to look for more planets.
                  </p>
             </Slide>   
             <Slide bottom>
                  <p className="welcome1-para2">Download the free Entertainment App   <span className='welcome1-spanPara2'> “TALKING ELON”</span> and join millions of potential new Mars citizens all over the world who are having fun with ELON.
                  </p>
            </Slide>     
            <div className="welcome1-icons">
            <Flip left>
              <img src={appll} className='welcome1-img' alt="" />
            </Flip>  
            <div className="welcome1-socials">
          <li ><Link to='@ExplorityNews' className="welcome1-icon"><FaTelegram /></Link></li>
          <li ><Link to='https://twitter.com/Explority_Space' className="welcome1-icon"><BsTwitter /></Link></li>
          <li ><Link to='https://www.facebook.com/Explority-110944468279108/' className="welcome1-icon"> <BsFacebook /></Link></li>
          </div>
            <Flip right>
              <img src={googg} className='welcome1-img' alt="" />
            </Flip>
            </div>
            </div>
        </div>
        <div className="welcome2">
            <Slide left>
            <h2 className="welcome2-title">Elon Friends</h2>
            </Slide>
            <Slide bottom>
            <h3 className="welcome2-SmTitle">Coming Soon</h3>
            </Slide>
            <div className="welcome2-bottom">
                <div className="welcome2-card">
                    <div className="card-center">    
                    <div className="welcome-cardLeft">
                    <img src={firstA} alt="" className='welcome2Card-img'/>
                    </div>
                    <div className="welcome-cardRight">
                       <GiChewedSkull className='welcome-card-icon'/> 
                       <span className='welcome-cardRight-span'>CZ</span>
                       <FaHeart className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>1000</span>
                       <BsCalendar2WeekFill className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>2025</span>
                       <ImPriceTags className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>69</span>
                       <GiBlackFlag  className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>Mars</span>
                    </div>
                    </div>
                    <h4 className='welcome2Card-title'>The character is gone to be released soon</h4>
                </div>
                <div className="welcome2-card">
                    <div className="card-center">    
                    <div className="welcome-cardLeft">
                    <img src={firstA2} alt="" className='welcome2Card-img'/>
                    </div>
                    <div className="welcome-cardRight">
                       <GiChewedSkull className='welcome-card-icon'/> 
                       <span className='welcome-cardRight-span'>BS</span>
                       <FaHeart className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>800</span>
                       <BsCalendar2WeekFill className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>2025</span>
                       <ImPriceTags className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>69</span>
                       <GiBlackFlag  className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>Mars</span>
                    </div>
                    </div>
                    <h4 className='welcome2Card-title'>The character is gone to be released soon</h4>
                </div>
                <div className="welcome2-card">
                    <div className="card-center">    
                    <div className="welcome-cardLeft">
                    <img src={firstA3} alt="" className='welcome2Card-img'/>
                    </div>
                    <div className="welcome-cardRight">
                       <GiChewedSkull className='welcome-card-icon'/> 
                       <span className='welcome-cardRight-span'>MZ</span>
                       <FaHeart className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>600</span>
                       <BsCalendar2WeekFill className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>2025</span>
                       <ImPriceTags className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>69</span>
                       <GiBlackFlag  className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>Mars</span>
                    </div>
                    </div>
                    <h4 className='welcome2Card-title'>The character is gone to be released soon</h4>
                </div>
                <div className="welcome2-card">
                    <div className="card-center">    
                    <div className="welcome-cardLeft">
                    <img src={firstA4} alt="" className='welcome2Card-img'/>
                    </div>
                    <div className="welcome-cardRight">
                       <GiChewedSkull className='welcome-card-icon'/> 
                       <span className='welcome-cardRight-span'>DT</span>
                       <FaHeart className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>400</span>
                       <BsCalendar2WeekFill className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>2025</span>
                       <ImPriceTags className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>69</span>
                       <GiBlackFlag  className='welcome-card-icon'/>
                       <span className='welcome-cardRight-span'>Mars</span>
                    </div>
                    </div>
                    <h4 className='welcome2Card-title'>The character is gone to be released soon</h4>
                </div>
            </div>
        </div>
        <div className="welcome3">
          <Slide bottom>
          <div className="welcome3-container">
            <div className="welcome3-right">
              <h3 className="welcome3-title">Mars Base</h3>
              <p className="welcome3-para">Mars Base is an action game for Android and iOS (and later Windows) that was inspired by the popular game Swamp Attack. Playing Mars Base mostly entails progressing through the game's many stages and competing against other gamers on levels of accomplishment as well as aesthetics or customisation.</p>
            </div>
            <div className="welcome3-left">
              <img src={game1} alt="" className='welcome3-img'/>
            </div>
          </div>
          </Slide>
          <Slide bottom>
          <div className="welcome3-container">
            <div className="welcome3-right">
              <h3 className="welcome3-title">Million$ Mars Mission</h3>
              <p className="welcome3-para">  The Explority space ship will launch as soon as one million tickets are sold. The journey to Mars will take 24 hours, but the space shuttle will be attacked by space pirates at all times until it reaches Mars. Most Earthlings will perish, and only 10 Earthlings will make it to the colony.</p>
            </div>
            <div className="welcome3-left">
              <img src={game3} alt="" className='welcome3-img'/>
            </div>
          </div>
          </Slide>
          <Slide bottom>
          <div className="welcome3-container">
            <div className="welcome3-right">
              <h3 className="welcome3-title">Mars Show</h3>
              <p className="welcome3-para">The Mars Talk studio has already been established by Explority. Sixty-nine invitations have been distributed. The Mars Emperor himself will be the guest of honour. Exploratory is launching a weekly conversation show about the state of the blockchain sector. The Mars Talk is likely to be highly controversial, with no limits on what participants may say.</p>
            </div>
            <div className="welcome3-left">
              <img src={game2} alt="" className='welcome3-img'/>
            </div>
          </div>
          </Slide>
        </div>
        <div className="welcome4">
          <div className="welcome4-container">
            <Slide bottom>
            <div className="welcome4-card">
            <h3 className="welcome4-title">Space Pay</h3>
            <RiSpaceShipFill className='welcome4-icon'/>
            <p className="welcome4-para">  SpacePay is a utility token based on the BNB-Chain that can be used to play a variety of games in the Explority ecosystem. Spacey will offer numerous income options.</p>
            </div>
            </Slide>
            <Slide bottom>
            <div className="welcome4-card">
            <h3 className="welcome4-title">Mars Pool</h3>
            <GiRingedPlanet className='welcome4-icon'/>
            <p className="welcome4-para">  Because of its high interest rates, staking can be a wonderful way to use SPACEPAY to produce passive income. Before you begin, it's critical to understand how SpacePay staking works.</p>
            </div>
            </Slide>
            <Slide bottom>
            <div className="welcome4-card">
            <h3 className="welcome4-title">Ecosystem</h3>
            <SiSpringsecurity className='welcome4-icon'/>
            <p className="welcome4-para">   It is important to construct a security monitoring system today where project developers can find financial and concept solutions away from the expensive and aggressive conditions of institutions and this is why we are building Explority Ecosystem..</p>
            </div>
            </Slide>
          </div>
        </div>
        <div className="welcome5">
          <div className="welcome5-container">
             <h3 className="welcome5-titleSm">Don't predict the future but create it</h3>
             <h2 className="welcome5-title">SpacePay</h2>
             <p className="welcome5-para">It's no longer a secret that cryptocurrencies are the future. There are now thousands of cryptocurrencies. The question remains: How many of these will survive. We, as Mars Office-X, have realized it and want to give our Mars citizens a future that is not only feasible on Earth but also on Mars and in space. Who knows, maybe you will trade with Klingons or Volkanians one day! Or maybe you'll buy a piece of land on MARS! SPACEPAY makes all of this come true.</p>
            <div className="weclome5-chart1">
              <PieChart />
             <div className="barChart"> <BarChart/> </div>
              <BartChart2 />
            <div className="welcome5-chart2"></div>  
            <div className="welcome5-chart3"></div>  
            </div>
            <div className="partElevenContainer">
        <div className="partElevenTable1 partTable">
          <Slide right>
            <span className="partElevenTitleMd">Token</span>
            <span className='partElevenSpa'>Name : SPACEPAY (SPAY)</span>
            <span className='partElevenSpa'>Contract : xxxxxxxxxxxxxxxxxxxxxxx</span>
            <span className='partElevenSpa'>Network : BNB chain</span>
            <span className='partElevenSpa'>Total Supply:	264.000.000 (farthest Distance from Earth to Mars) </span>
            <span className='partElevenSpa'>Available Supply:	250.000.000</span>
            </Slide>
        </div>
        <div className="partElevenTable2 partTable">
        <span className="partElevenTitleMd">Allocation: </span>
            <Slide right > 
            <span className='partElevenSpa'>Fair launch 	30 %	75.000.000</span>
            <span className='partElevenSpa'>Mars-Pool 	15 %	37.500.000</span>
            <span className='partElevenSpa'>Earn System	15 %	37.500.000</span>
            <span className='partElevenSpa'>Liquidity 	10 %	25.000.000</span>
            <span className='partElevenSpa'>Team	        10 %	25.000.000</span>
            <span className='partElevenSpa'>Advisors	    10 %	25.000.000</span>
            <span className='partElevenSpa'>Exchanges 	5 %	    12.500.000</span>
            <span className='partElevenSpa'>Ecosystem Fund	5 %	12.500.000</span>
            </Slide>
        </div>
        {/* <div className="partElevenTable3 partTable">
        <span className="partElevenTitleMd">Tokenomics</span>
            <span className='partElevenSpa'>Development  	30 %</span>
            <span className='partElevenSpa'>Marketing	30 %</span>
            <span className='partElevenSpa'>Liquidity	20 %</span>
            <span className='partElevenSpa'>Mars-Pool	20 %</span>
        </div> */}
        </div>
            
          </div>
          
        </div>
        <div className="welcome6">
        <div className="home8-container">
            <div className="how-to-earn">
              <Slide left >
              <div className="how letter">
              <span>H</span>
              <span>O</span>
              <span>W</span>
              </div>
              <div className="to letter">
              <span>T</span>
              <span>O</span>
              </div>
              <div className="earn letter">
              <span>E</span>
              <span>A</span>
              <span>R</span>
              <span>N</span>
              </div>
              <div className="space letter">
              <span>S</span>
              <span>P</span>
              <span>A</span>
              <span>C</span>
              <span>E</span>
              </div>
              <div className="pay letter">
              <span>P</span>
              <span>A</span>
              <span>Y</span>
              </div>
              </Slide>
            </div>
              <Slide bottom>
            <div className="home8-top">
              {/* <h3 className="home8-title">Staking</h3> */}
              <p className="para-top8">Martians who have SpacePay will be able to increase their supply through X-pool</p>
              {/* <button className="home8-button"><Link to='/staking'style={{color:'inherit'}}>Go to staking</Link></button> */}
            </div>
            </Slide>
            <div className="home8-bottom">
              <Slide bottom>
              <div className="home8-paraContainer">
                <h3 className="home8-title">Play to Earn</h3>
                <p className="home8-para">Explority P2E system is one of the best P2E concepts since it allows players to earn the Native Token SpacePay in multiple ways. This provides the gamer with an infinite number of opportunities to gain money. The more he plays and wins, the more SpacePay is credited to his account.</p>
              </div>
              <div className="home8-paraContainer">
                <h3 className="home8-title">Add to Earn</h3>
                <p className="home8-para">As we strive to incentivize our growing community, all you need to do as a Mars Smuggler is send a link to our Telegram group to your friends. When a friend lands on Mars and is checked by our alien bot Hesperian 1, you can add their name and earn SpacePay.</p>
              </div>
              <div className="home8-paraContainer">
                <h3 className="home8-title">Entertain to Earn</h3>
                <p className="home8-para">Participating in a video contest is easy with the Talking Elon app, which allows users to post videos. The lucky winners will be recognized as Mars 
                Ambassadors and their cash prizes. With this function, Ambassadors may join Mars' VIP club and obtain early access to the NFT market at preferential terms.</p>
              </div>
              <div className="home8-paraContainer">
                <h3 className="home8-title">Tap to earn</h3>
                <p className="home8-para">the Crypto market is very stressful or often boring and definitely not for the faint of heart. Most traders watch the chart for hours and even days and this time is often lost. Do you have enough endurance? Or would you rather use helpers? Find out what the Treasure Box hides. 
                bring the counter to 0 and you will definitely be rewarded. Tap! Tap! Tap!
                with every 0 there is a gift. SpacePay, Vouchers, Smartphones, Laptops, Tesla Cars and Bitcoins and more.</p>
              </div>
            </Slide>
            </div>
       </div>
        </div>
        {/* <div className="welcome7">
          <h2 className="welcome7-title">ROAD MAP</h2>
        <div className="home9-container">
        <div className="first">
          <h3 className="home9-title">Q3 2022</h3>
          <p className="home9-para">
         <span> L</span>aunch Website <br />
         <span> L</span>aunch WhitePaper <br />
         <span> L</span>aunch Casual App "Talking Elon 1.0" <br />
         <span> L</span>aunch SpacePay (Spay) Smart-contract on BNB CHAIN <br />
         <span> C</span>ERTIC Audit <br />
         <span> T</span>ÜV Germany Audit <br />
         <span> S</span>tart Stacking pool "Mars Pool." <br />
         <span> T</span> he 1 Million $ Mars Mission – Mission Mars 1 <br />
         <span> L</span>aunch NFT Serie Celebrities <br />
         <span> L</span>aunch limited NFT Serie UFO <br />
         <span> E</span>ntry of the first Talking guest on Mars colony <br />
         <span> S</span>tart of Elon Show

          </p>
        </div>
        <div className="second">
        <h3 className="home9-title">Q4 2022</h3>
        <p className="home9-para">
       <span> U</span>pdate Talking Elon 2.0 <br />
       <span> E</span>RC20 bridging <br />
       <span> L</span>isting SpacePay on CoinGecko and CoinMarketCap <br />
       <span> E</span>nable Trustwallet and Metamask Wallet SpacePay Logo <br />
       <span> S</span>tart of Elon-Mars Shop-X2 <br />
       <span> E</span>ntry of the Second Guest on Mars Colony <br />
       <span> L</span>aunch NFT Serie <br />
       <span> L</span>aunch of Mars Base Beta 1.0 <br />
       <span> I</span>nitial Partnership announcements <br />
       <span> A</span>nnouncement of major strategic partnership/exchange to bring Explority to the next level, making SpacePay accessible to the masses.
        </p>
        </div>
        <h2 className="home9-titleBottom">More details will be provided closer to the time</h2>
      </div>
        </div> */}
        <div className='marsM'>

         <Slide bottom> 
        <h3 className="marsM-title">Mars Mission</h3>
        </Slide>
        <div className="marsM-container">
          <div className="marsM-top">
        <Slide bottom>  
            <p className="top-para">Smuggler has created a ticket sales mechanism to ensure that everyone has a chance to purchase a ticket. Of course, users will be able to purchase more than one ticket.
            When the ten remaining survivors arrive to Mars, Elon, the Emperor of Mars, will honour them for their bravery. Ten new Martians are granted about one million dollars at the end of each mission.
            </p>
          </Slide>
          </div>
          {/* <div className="marsM-bottom">
            <div className="space-parent">
             <div className="spaceShip-section">
                <h2 className="space-title">1 tickets - 1$</h2>
               <img src={space} alt="" />
             </div>
             <div className="spaceShip-section">
                <h2 className="space-title">3 tickets - 5$</h2>
               <img src={space} alt="" />
             </div>
             <div className="spaceShip-section">
                <h2 className="space-title">5 tickets - 10$</h2>
               <img src={space} alt="" />
             </div>
             <div className="spaceShip-section">
                <h2 className="space-title">10 tickets - 25$</h2>
               <img src={space} alt="" />
             </div>
             <div className="spaceShip-section">
                <h2 className="space-title">25 tickets - 100$</h2>
               <img src={space} alt="" />
             </div>
            </div>
          </div> */}
        </div>
        </div>
        <div className='marsBase'>
         <Slide bottom> 
        <h2 className="marsBase-title">Mars Base</h2>
        <div className="marsBase-container">
            <div className="marsBase-top">
                <h2 className="marsTop-title">Comming Soon</h2>
                <p className="marsTop-para">
                Everyone who makes it to Mars will have a distinct perspective on life on the red planet.
                The most crucial task for Earthlings who make it to Mars is defending MARS BASE 1 from regular extra-terrestrial Troll incursions. Attacks and conquering efforts by 69 different alien Trolls are ongoing. Elon as Emperor would lead the war with the support of other celebs that appeared in his Show and made it to Mars. <br />
                Mars Base is an action game for Android and iOS (and later Windows) that was inspired by the popular game Swamp Attack. Playing Mars Base mostly entails progressing through the game's many stages and competing against other gamers on levels of accomplishment as well as aesthetics or customisation. The activities in the game are as follows :
                </p>
                <p className="marsTop-para">
                Of course, players can continue to purchase or earn NFT weaponry. The more powerful the weaponry, the more points the player can gain. These points can later be turned into NFTs or, in the case of the commons, Explority native Coin SPACEPAY.
                </p>
            </div>
            {/* <div className="marsB-3d">
             <div className="marsB-section">
                <h2 className="marsB3d-title">3d Elon Musk character</h2>
               <img src={character} alt="" />
             </div>
             <div className="marsB-section">
                <h2 className="marsB3d-title">3d Robot</h2>
               <img src={character} alt="" />
             </div>
             <div className="marsB-section">
                <h2 className="marsB3d-title">3d Pyramid</h2>
               <img src={character} alt="" />
             </div>
             <div className="marsB-section">
                <h2 className="marsB3d-title">3d Cyber Truck</h2>
               <img src={character} alt="" />
             </div>
            </div> */}
        </div>
        </Slide>

        </div>
        <div className='ecosysteem'>
        <div className="ecosysteem-container">
          <Slide bottom>
        <h2 className="ecosysteem-title">Ecosystem</h2>
        </Slide>
            <div className="ecosysteem-top">
              <Slide bottom>
            <img src={blockchainn} alt="" className='blockchainn'/>
            </Slide>
            <Slide bottom>   
           <p className="ecosysteem-para1"> It is critical to construct a security monitoring system today where project developers can find financial and concept solutions away from the expensive and aggressive conditions of institutions. However, an important part of this simulation is the development of a secure blockchain system that can later be implemented on Mars, which is not just science fiction. EXPLORITY is creating a future ecosystem in which individuals, start-ups, and organizations can develop ideas, concepts, and projects even if they lack the experience or non-coal means to realize them. The Explority ecosystem connects project developers and allows them to share and borrow ideas and financial resources.</p>
           </Slide>
           </div>
        </div>
        </div>
        <div className='about'>
        <div className="about-container">
            <Slide bottom>
            <div className="top-about">
            <h2 className="about-bgTitle">About us</h2>
            <p className="about-para">We're creating the best interactive entertainment experience by making games that changes the way people have fun.
             When you have fun doing something, you take it seriously, and we have a lot of fun doing what we do.
             We believe that imagination is more important than knowledge, because knowledge is limited. True creativity always comes when you lack something.
             </p>
             </div>
             </Slide>
             <div className="bottom-about">
              <Slide bottom>
              <div className="bottom-left">
             <h2 className="about-smTitle">what we are about</h2>
             <p className="about-paraBottom">We develop very crazy ideas with a mix of gaming and entertainment. We build for the future and have fun doing it. With a strong and very talented team, that is constantly growing, we give you the opportunity to live new fun experiences every day with our top-notch entertainment app "Talking Elon".
             </p>
             </div>
             </Slide>
             <Slide bottom>
             <div className="bottom-right"></div>
             </Slide>
             </div>
             <Slide bottom>
        <h2 className="bottom-title">Our team</h2>
        <div className="about-team">
          <div className="about-person">
            <div className="person-img">
              {/* <img src={mann} alt="" /> */}
            </div>
            <h3 className="person-name">Ben Khalifa</h3>
            <p className="person-para">CE0 Explority</p>
          </div>
          <div className="about-person">
            <div className="person-img">
              {/* <img src={woman} alt="" /> */}
            </div>
            <h3 className="person-name">C.Ben Massoud</h3>
            <p className="person-para">CM0 Explority</p>
          </div>
          <div className="about-person">
            <div className="person-img">
              {/* <img src={womann} alt="" /> */}
            </div>
            <h3 className="person-name">R Winkler</h3>
            <p className="person-para">Chief of staff</p>
          </div>
          <div className="about-person">
            <div className="person-img">
              {/* <img src={man} alt="" /> */}
            </div>
            <h3 className="person-name">Ben Khalifa</h3>
            <p className="person-para">CE0 Explority</p>
          </div>
        </div>
          </Slide>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  )
}

export default welcome
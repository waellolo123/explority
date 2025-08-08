import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import './talkingElon.css'
import character1 from '../../assets/AstroPic1.png'
import character2 from '../../assets/AstroPic2.png'
import character3 from '../../assets/Astropic3.png'
import character4 from '../../assets/AstroPic4.png'
import elonCharacter from '../../assets/elon1.jpg'
import Footer from '../../components/footer/Footer'
import Slide from 'react-reveal/Slide';


const TalkingElon = () => {
  return (
    <div className='talkingElon'>
      <Navbar />
      <div className="talkingElon1">
        <Slide left>
        <div className="talkingElon1-left">
          <h2 className="talkingElon1-titleLeft">Checkout our Talking Elon Mobile Game</h2>
          <button className="talkingElon1-btn">Download Game</button>
        </div>
          </Slide>
        <div className="talkingElon1-right">
          <Slide right >
          <h2 className="talkingElon1-title">Talking Elon</h2>
          <p className="talkingElon1-para1">It all starts with the game <span> "TALKING ELON."</span> A 2029 application depicting ELON MUSK as the EMPEROR of Mars. In this fantasy world, ELON, the new <span> EMPEROR OF MARS,</span> is tasked with transporting people from Earth to his new colony, MARS BASE 1, in Mars' <span> ARABIA TERRA </span>region.</p>
          <p className="talkingElon1-para2"><span>Many people </span>on  Earth wish to travel to and live on Mars.
          The Talking Elon app is intended to keep those who want to go to Mars entertained while they wait for their trip.
          The app allows anyone to connect with millions of other people who want to live on Mars. In the game, Elon can converse and laugh with Earthlings. The new Emperor of Mars will be able to answer questions and even sing if taught.
          The new emperor receives a Mayday call from Earth: someone wishes to travel to Mars and immediately <span> leave Earth </span>after being duped.
          Elon the Emperor takes his Space X shuttle to Earth, then to his futuristic base.
          Several events occur during the conversation with the Elon character. The application's user must search for all possible <span> answers.</span>
          In addition to Elon's responses, many other movements are incorporated into the various sections of the space.
          </p>
          <p className="talkingElon1-para3"><span> At first glance, </span>some of the responses appear to be typical. <span> Explority, </span>on the other hand, has hidden some combinations in the application.
          When a user makes one of these combinations by accident,<span> the treasure box</span> opens and the user receives their <span> reward.</span> The solutions to these puzzles are not simple, but the rewards are substantial.
          Even if they don't figure out the secret combinations, many players will receive something because <span> NFTs and gifts </span>are given out frequently throughout the game.
          You can use the app to record clips to remember incredible moments and experiences. Smart people, on the other hand, should concentrate on the minor details.
          </p>
          </Slide>
        </div>
      </div>
      <div className="talkingElon2">
        <Slide bottom>
        <div className="talkingElon2-left">
        <h2 className="talkingElon2-title">Elon Character</h2>
        <p className="talkingElon2-para1">Elon Character's numerous moves are demonstrated briefly. He is ambitious, fast, critical, and efficient in his work life.
        Elon is a Type 1, which implies he is intelligent, principled, and judicial by nature.
        He is driven to see justice and equality win in the world, even when he doesn't feel like it. Because of his personality type, he is generally confident and driven to achieve. You may play the part and offer your opinions on his traits using this game.
        </p>
        {/* <button className='talkingElon2-btn'>Discover our characters</button> */}
        </div>
        </Slide>
      </div>
      <div className="talkingElon3">
        <Slide left>
        <div className="talkingElon3-containerLeft">
          <h2 className="talkingElon3-title">Voice Function and Entertainment</h2>
          <p className="talkingElon3-para">After depositing 1 BUSD or other cryptocurrency, each user will be able to enjoy this entertaining experience. The activation can be renewed at any time throughout the next 24 hours. During activation, the user will be rewarded and will get surprises gifts in their wallet. As a result, the $1 investment is worthwhile since the user receives the voice function as well as the native Explority token "SPACEPAY (SPAY)."
          Explority intends to use this method to make SpacePay accessible to as many people as possible and widely available within the community. The notion of this long-term system is one of several pillars that will reduce the volatility of currency exchanges and provide future stability.
          </p>
          <button className="talkingElon3-btn">Activate Your Voice Function</button>
        </div>
        </Slide>
        <Slide right>
          <div className="talkingElong3-containerRight">
            <h2 className="talkingElon3-rightTitle">Elon Entertain contest:</h2>
            <p className="talkingElon3-rightPara">Our members will get access to a substantial portion of the entertainment system. Using the app is akin to embracing the Mars trend on social networks. Soprano and emperor sing-alongs, witty exchanges, and hilarious video clips are shared on social media. Explority will hold a Mars competition once a week. Participating in a video contest is simple with the Talking Elon app. The chosen winners will be named Mars Ambassadors and will receive financial awards. Ambassadors can use this capability to join Mars' VIP club and gain early access to the NFT market at favourable conditions.</p>
          </div>
          </Slide>
      </div>
      <div className="talkingElon4">
        <Slide bottom>
         <h2 className="talkingElon4-titleBg">Talking Elon and Friends:</h2>
         <p className="talkingElon4-paraBg">Emperor Elon isn't the only one having a good time. Celebrities from all around the world will be added to the app one by one. CZ, BRITNEY SPEAR, Bill Gates, Mike Tyson, and others are organizing the event. As a result, Explority is already working on a Mars performance and here are some examples of the types of characters you might see:</p>
         </Slide>
         <div className="talkingElong4-wrapper">
          <Slide left>
           <div className="talkingElon4-left">
           <div className="talkingElon4-card">
            <img src={character1} alt="" className='talkingElon4-img'/>
            <h3 className="talkingElon4-title">CZ (CEO von Binance)</h3>
            <p className="talkingElon4-para">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui, doloribus.</p>
           </div>
           <div className="talkingElon4-card">
            <img src={character2} alt="" className='talkingElon4-img'/>
            <h3 className="talkingElon4-title">CZ (CEO von Binance)</h3>
            <p className="talkingElon4-para">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui, doloribus.</p>
           </div>
           </div>
           </Slide>
           <div className="talkingElon4-center">
            <Slide bottom>
           <div className="talkingElon4-superCard">
           <img src={elonCharacter} alt="" className='talkingElon4-imgS'/>
            <h3 className="talkingElon4-title">CZ (CEO von Binance)</h3>
            <p className="talkingElon4-para">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui, doloribus.</p>
           </div>
           </Slide>
           </div>
           <Slide right>
           <div className="talkingElon4-right">
           <div className="talkingElon4-card">
            <img src={character3} alt="" className='talkingElon4-img'/>
            <h3 className="talkingElon4-title">CZ (CEO von Binance)</h3>
            <p className="talkingElon4-para">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui, doloribus.</p>
           </div>
           <div className="talkingElon4-card">
            <img src={character4} alt="" className='talkingElon4-img'/>
            <h3 className="talkingElon4-title">CZ (CEO von Binance)</h3>
            <p className="talkingElon4-para">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui, doloribus.</p>
           </div>
           </div>
           </Slide>
           </div>
      <Footer />
      </div>
    </div>
  )
}

export default TalkingElon
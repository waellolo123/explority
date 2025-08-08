import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import Footer from '../../components/footer/Footer'
import './marsMission.css'
import woman1 from '../../assets/womann1.jpg'
import woman2 from '../../assets/womann2.jpg'
import man1 from '../../assets/mann1.jpg'
import man2 from '../../assets/mann2.jpg'
import man3 from '../../assets/mann3.jpg'
import coming from '../../assets/coming20.jpeg'
import Slide from 'react-reveal/Slide';



const MarsMission = () => {
  return (
    <div className='marsMission'>
      <Navbar />
      <div className="marsM-box1">
      <Slide bottom>
        <h2 className="marsM-heading">Explanation</h2>
        <p className="marsM-para">The space shuttle of Explority has a limited number of seats. Those who do not have a ticket to Mars can acquire contraband tickets. One million lifelines are only sold once.
        The Explority Space Shuttle will launch as soon as one million lifelines are sold, and the voyage to Mars will take 24 hours. However, the Space Shuttle will be ambushed by space pirates at any time until it arrives on Mars. The majority of the earthlings will perish, and just ten will make it to the colony.
        Smuggler has developed a ticket sales mechanism to ensure that everyone gets the opportunity to purchase a ticket. Of course, users will be allowed to purchase several tickets.
        Elon, the Emperor of Mars, will recognize the final 10 survivors for their bravery when they arrive on Mars. At the end of each trip, the 10 new Martians will get around one million dollars.
        </p>
        </Slide>
        <Slide top>
        <h2 className="marsM-heading">Smugler</h2>
        </Slide>
        <Slide bottom>
        <div className="smuglers-box">
          <div className="sBox">
            <h2 className="sBox-title">SELONIA</h2>
            <img src={coming} alt="" className='sBox-img'/>
            <p className="sBox-para">She offers <span className='sBox-span'> 1$ </span>tickets.
             She provides a flight with bad conditions and no defence system against attacks during the journey. Earthlings will receive one Lifeline.
            </p>
          </div>
          <div className="sBox">
            <h2 className="sBox-title">BOMBO</h2>
            <img src={coming} alt="" className='sBox-img'/>
            <p className="sBox-para">He is a skilled smuggler who is aware of the attackers' hazards. He offers his passengers three lifelines for the price of  <span className='sBox-span'>  5$ </span> .
            </p>
          </div>
          <div className="sBox">
            <h2 className="sBox-title">PALOMBO</h2>
            <img src={coming} alt="" className='sBox-img'/>
            <p className="sBox-para">A smuggler with rich experience who knows how to protect his earthlings.
            Traveling with him is somewhat safe. He is selling 5 Lifelines for <span className='sBox-span'> 10$ </span>.
            </p>
          </div>
          <div className="sBox">
            <h2 className="sBox-title">TIPPA</h2>
            <img src={coming} alt="" className='sBox-img'/>
            <p className="sBox-para">She is an experienced flight manager with a high level of security. Her clients have a decent probability of surviving. She is selling 10 Lifelines for <span className='sBox-span'> 25$ </span>.
            </p>
          </div>
          <div className="sBox">
            <h2 className="sBox-title">MEMPHIS</h2>
            <img src={coming} alt="" className='sBox-img'/>
            <p className="sBox-para">He is an ALPHA Smuggler who gives his passengers the best chance of survival. On every journey, he promises them the best level of security. He is selling 25 Lifelines for <span className='sBox-span'> 100$ </span>.
            </p>
          </div>
        </div>
          </Slide>
        <div className="conditions-box">
          <Slide right>
          <h2 className="marsM-heading">Conditions</h2>
          <p className="conditions-para"> <span className='conditions-paraBullet'> •	</span> To gain access to the journey, the earthling must purchase a one-way Mars flight ticket. This ticket can be bought from the Mars Shop or acquired through various Explority competitions and giveaways.</p>
          <p className="conditions-para"> <span className='conditions-paraBullet'> •	</span>There will be a limited quantity of official tickets available. As a result, earthlings will have to contact one of the smugglers in order to obtain lifelines.</p>
          <p className="conditions-para"> <span className='conditions-paraBullet'> •	</span>Earthlings can obtain or acquire more than one ticket to increase their chances of reaching Mars by using the various Smuggler Packages.</p>
          <p className="conditions-para"> <span className='conditions-paraBullet'> •	</span>Only ten Earthlings will survive until Mars.</p>
          <p className="conditions-para"> <span className='conditions-paraBullet'> •	</span>The journey begins when exactly one million lifelines are sold. (The initial voyage will begin with only 100.000 Earthlings on board.)</p>
          <p className="conditions-para"> <span className='conditions-paraBullet'> •	</span>Earthlings can only purchase one shipment using a Blockchain wallet or a payment device. It is not possible to purchase several packages using the same Wallet or payment device.</p>
          </Slide>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default MarsMission
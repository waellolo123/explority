import React from 'react';
import Navbar from '../../components/navbar/Navbar';
import './marsBase.css';
import tof1 from '../../assets/marsB1.jpg';
import thre from '../../assets/3d1.jpg';
import {GiSwitchWeapon} from 'react-icons/gi';
import {CgGhostCharacter} from 'react-icons/cg';
import {AiOutlineFileSearch} from 'react-icons/ai';
import {GiRollingEnergy} from 'react-icons/gi';
import {GiReloadGunBarrel} from 'react-icons/gi';
import {GiLevelTwo} from 'react-icons/gi';
import {GiHeavyBullets} from 'react-icons/gi';
import {GiTimeTrap} from 'react-icons/gi';
import {GiLiquidSoap} from 'react-icons/gi';
import weapon1 from '../../assets/weap2.jpg'
import weapon2 from '../../assets/weap1.jpg'
import Footer from '../../components/footer/Footer';



const MarsBase = () => {
  return (
    <div className='marsBaseP'>
      <Navbar />
      <div className="marsBase-boxes">
       <h2 className="marsBaseP-title">OVERVIEW
       <span className='marsBaseP-titleSp'><AiOutlineFileSearch /></span>
       </h2>
      <div className="marsBase-box1">
       <div className="box1-left">
        <div className="left-para1">Every visitor to Mars will have a unique perspective on life on the red planet.
        The most crucial task for Earthlings landing on Mars is to defend MARS BASE 1 from extraterrestrial Troll assaults. 69 distinct alien Trolls are launching attacks and conquering endeavors. Elon will lead the fight as Emperor, with the help of other celebrities who have featured on his program and arrived on Mars.
        </div>
        <div className="left-para2">Mars Base is an Android and iOS (and eventually Windows) action game inspired by the popular game Swamp Attack. Playing Mars Base entails mostly moving through the game's many stages and competing against other players on levels of accomplishment as well as aesthetics or customizing. The following are the activities in the game: <br />

        • Shoot with various guns by TAPING THE SCREEN. <br />
        • DRAG AND DROP bombs onto the Mars-Trolls. <br />
        • Don't miss a beat — SWITCH WARRIORS DURING THE ACTION! <br />
        • BEFORE BEGINNING A NEW LEVEL, UPGRADE AND EQUIP YOURSELF WITH GUNS AND BOMBS. <br />
        • Drink a potion to CONTINUE PLAYING if you die or to rapidly replenish your energy. <br />
        </div>
        <div className="left-para3">Of course, players can continue to purchase or earn NFT weaponry. The more powerful the weaponry, the more points the player can gain. These points can later be turned into NFTs or, in the case of the commons, Explority native Coin SPACEPAY.</div>
       </div>
       <div className="box1-right"></div>
      </div>
      <div className="flou">
       <div className="flou-shape">
        </div> 
      <div className="marsBase-box2">
        <div className="box2-card">
          <h2 className="boxCard-title">Preparation</h2>
          <p className="boxCard-para">At the start of each level, the player is informed of the Mission they must complete and the extent to which they will be restricted. In addition, they can specify whether and which types of power-ups/weapons they wishe to enable for this level, which will subsequently be generated automatically.</p>
          <img src={tof1} alt="" className='boxCard-img'/>
        </div>
        <div className="box2-card">
          <h2 className="boxCard-title">Play</h2>
          <p className="boxCard-para">The player must achieve the tasks in as few moves and Screen taps as possible (eliminate all Trolls with as little ammunition as possible). The player obtains a set number of points based on the number of Aliens defeated and can collect several Gifts in each level (Coins, new Weapons or Ammunition).</p>
          <img src={tof1} alt="" className='boxCard-img'/>
        </div>
        <div className="box2-card">
          <h2 className="boxCard-title">End</h2>
          <p className="boxCard-para">The game ends when either all Trolls are eliminated or the aliens successfully take over the base. The first one gives the player a reward and unlocks the following level. The second compels the player to replay the level.</p>
          <img src={tof1} alt="" className='boxCard-img ma9rous'/>
        </div>
      </div>
      <h2 className="marsBaseP-title">CHARACTERS 
      <span className='marsBaseP-titleSp'> <CgGhostCharacter /></span>
      </h2>
      <div className="marsBase-box3">
        <div className="protagonists">
          <h2 className="protagonists-titleBg">Protagonists</h2>
          <div className="protagonists-card">
            <div className="protagonists-left">
              <img src={thre} alt="" />
            </div>
            <div className="protagonists-right">
              <h3 className="protagonists-title">Elon Musk : </h3>
              <p className="protagonists-para">The Mars Base Colony's owner must defend his colony from a swarm of Mars trolls who believe he is an intruder on their planet. He appears cranky, although he appears to be deeply calm and lovely.</p>
            </div>
          </div>
          <div className="protagonists-card">
            <div className="protagonists-left">
              <img src={thre} alt="" />
            </div>
            <div className="protagonists-right">
              <h3 className="protagonists-title">Maye Musk :  </h3>
              <p className="protagonists-para">Elon Musk's mother assists him in defending the colony.
              She carries a Golden Cowboy revolver and is always dressed elegantly.
             </p>
            </div>
          </div>
          <div className="protagonists-card">
            <div className="protagonists-left">
              <img src={thre} alt="" />
            </div>
            <div className="protagonists-right">
              <h3 className="protagonists-title">ROBOTO :  </h3>
              <p className="protagonists-para">The powerful humanoid that protects Elon Musk and his base. He is the first line of defence against aliens, wielding a Laser-Gun</p>
            </div>
          </div>
          <div className="protagonists-card">
            <div className="protagonists-left">
              <img src={thre} alt="" />
            </div>
            <div className="protagonists-right">
              <h3 className="protagonists-title">Nicola Tesla : </h3>
              <p className="protagonists-para">The knight of honour. He employs an invention that creates electric shocks and weakens the Trolls.</p>
            </div>
          </div>
          <div className="protagonists-card">
            <div className="protagonists-left">
              <img src={thre} alt="" />
            </div>
            <div className="protagonists-right">
              <h3 className="protagonists-title">Doge dog : </h3>
              <p className="protagonists-para">Elon Musk's personal favourite. He injures the attackers by throwing hot dogs at them. The attackers are powerless against the Hotdog Canon.</p>
            </div>
          </div>
        </div>
        <div className="antagonists">
        <h2 className="protagonists-titleBg">Antagonists</h2>
        <div className="protagonists-card">
            <div className="protagonists-left">
              <img src={thre} alt="" />
            </div>
            <div className="protagonists-right">
              <h3 className="protagonists-title">CEO IB : </h3>
              <p className="protagonists-para">The head of an intergalactic bank that possesses a lot of gold and intends to destroy the new Mars Base 1 colony. He attempts to halt blockchain technology on Mars before it rescues the Earth. He gives the Mars Trolls the command to destroy it.</p>
            </div>
          </div>
        <div className="protagonists-card">
            <div className="protagonists-left">
              <img src={thre} alt="" />
            </div>
            <div className="protagonists-right">
              <h3 className="protagonists-title">Mars Trolls :  </h3>
              <p className="protagonists-para">With each strike, they get stronger and quicker. Some of them obtain unusual weaponry and fire at the colony. Some run, while others ride in mobile or fast vehicles. Others drop from the sky and attack. The boss emerges at the end of the episode, and you must fight him with all your might.</p>
            </div>
          </div>
        <div className="protagonists-card">
            <div className="protagonists-left">
              <img src={thre} alt="" />
            </div>
            <div className="protagonists-right">
              <h3 className="protagonists-title">Troll Boss </h3>
              <p className="protagonists-para">They always appear at the end of an episode. They are, of course, stronger and with more potent weaponry than the other trolls. It may not always be easy to defeat them, but if the player succeeds, they will be massively rewarded</p>
            </div>
          </div>
        </div>
      </div>
      <h2 className="marsBaseP-title">
         WEAPONS
      <span className='marsBaseP-titleSp'><GiSwitchWeapon /></span>
      </h2>
      <div className="marsBase-box4">
          <p className="weapons-para">
          Elon Musk will be armed with a firearm and basic ammunition at the start of the game. The player can instantly enhance and strengthen his gaming character.
          Even if they do not purchase it. In later stage, the player will be able to access these weapons one by one.
          </p>
          <div className="weapons-section">
          <div className="normal-weapons">
            <div className="weapon-card">
              <h2 className="weaponCard-titleBg">Basic Texas Gun</h2>
              <img src={weapon1}  alt='weapon-img' className='weapon-img'/>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'> <GiRollingEnergy /></span>Automatic Charg</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLevelTwo /></span> Level 1 to 6</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiHeavyBullets /></span> Max 12 Shoots</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'> <GiReloadGunBarrel /></span>Reload</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiTimeTrap /></span> 2 Shoot every 1 Second</h3>
            </div>
            <div className="weapon-card">
              <h2 className="weaponCard-titleBg">Laser Taser</h2>
              <img src={weapon2}  alt='weapon-img' className='weapon-img'/>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLevelTwo /></span>Episode 2 level 1</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiHeavyBullets /></span>Magazine 30 Shoots</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiHeavyBullets /></span>Purshase = 120 Shoots</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'> <GiReloadGunBarrel /></span>3 Second for full reload</h3>
            </div>
            <div className="weapon-card">
              <h2 className="weaponCard-titleBg">Laser Long Gun</h2>
              <img src={weapon1}  alt='weapon-img' className='weapon-img'/>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLevelTwo /></span>Episode 3 level 8</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiHeavyBullets /></span>Magazine 20 Shoots</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiHeavyBullets /></span>Purshase = 60 Shoots</h3>
            </div>
            <div className="weapon-card">
              <h2 className="weaponCard-titleBg">Fire Thrower</h2>
              <img src={weapon2}  alt='weapon-img' className='weapon-img'/>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLevelTwo /></span>Episode 4 level 5</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLiquidSoap /></span>Magazine 1 litter Stuff</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLiquidSoap /></span>Purshase 1 litter Stuff</h3>
            </div>
            <div className="weapon-card">
              <h2 className="weaponCard-titleBg">Alien Gun</h2>
              <img src={weapon2}  alt='weapon-img' className='weapon-img'/>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLevelTwo /></span>Episode 4 level 5</h3>
            </div>
            <div className="weapon-card">
              <h2 className="weaponCard-titleBg">Chemical Long Gun</h2>
              <img src={weapon1}  alt='weapon-img' className='weapon-img'/>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLevelTwo /></span>Episode 6 level 15</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLiquidSoap /></span>1 Litter Pock Green Chemical Stuff</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLiquidSoap /></span>Purshase 1 litter </h3>
            </div>
            <div className="weapon-card">
              <h2 className="weaponCard-titleBg">Falcon-Rocket Thrower</h2>
              <img src={weapon1}  alt='weapon-img' className='weapon-img'/>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLevelTwo /></span>Episode 7 level 12</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLiquidSoap /></span>1 Litter Pock Green Chemical Stuff</h3>
              <h3 className="weaponCard-titleSm"><span className='weapons-span'><GiLiquidSoap /></span>Purshase Package 3 falcon Rockets </h3>
            </div>
          </div>
            <h2 className="specialWeapons-title">
            <span className='specialWeapon-titleSp'><GiSwitchWeapon /></span>
            Special Weapons</h2>
            <p className="specialWeapon-para">Elon requires more powerful weapons to defend his Base in order to increase his chances of victory. hence, the Shop provides the option of purchasing special weaponry.</p>
          <div className="special-weapons">
            <div className="weapon-card">
              <h2 className="SpweaponCard-titleBg">BasketBall</h2>
              <img src={weapon1}  alt='weapon-img' className='weapon-img'/>
            </div>
            <div className="weapon-card">
              <h2 className="SpweaponCard-titleBg">Hand Bomb</h2>
              <img src={weapon2}  alt='weapon-img' className='weapon-img'/>
            </div>
            <div className="weapon-card">
              <h2 className="SpweaponCard-titleBg">Anti-Troll Spray</h2>
              <img src={weapon1}  alt='weapon-img' className='weapon-img'/>
            </div>
            <div className="weapon-card">
              <h2 className="SpweaponCard-titleBg">Cybertruck</h2>
              <img src={weapon2}  alt='weapon-img' className='weapon-img'/>
            </div>
            <div className="weapon-card">
              <h2 className="SpweaponCard-titleBg">Meteorite</h2>
              <img src={weapon1}  alt='weapon-img' className='weapon-img'/>
            </div>
            <div className="weapon-card">
              <h2 className="SpweaponCard-titleBg">Asteroid</h2>
              <img src={weapon2}  alt='weapon-img' className='weapon-img'/>
            </div>
            <div className="weapon-card">
              <h2 className="SpweaponCard-titleBg">UFO Ship</h2>
              <img src={weapon1}  alt='weapon-img' className='weapon-img'/>
            </div>
            <div className="weapon-card">
              <h2 className="SpweaponCard-titleBg">Falcon 9 Rocket</h2>
              <img src={weapon2}  alt='weapon-img' className='weapon-img'/>
            </div>
          </div>
          <p className="specialWeapon-para2">Ammunition: At any time, the player can purchase ammunition for any weapon they own.
          However, the more they play and win, the more ammunition they will have.
          </p>
          </div>
      </div>
      </div>
      <div className="marsBase-box5">
        <div className="marsBase-box5-container">
          <div className="box5-card">
            <h3 className="box5-title">Defence System</h3>
            <p className="box5-para">The user can buy humorous protection equipment like a dog that barks at intruders and slows them down. Exploding mines, lockdowns, the Laser Field, and other features
           If all of these weapons and defence systems are ineffective, more antagonists can be activated for a better chance. Among them are celebrities who have previously been on the Mars show and in the Talking Elon app.
           Antagonists include CZ, Jack Dorsey, Britney Spears, Bill Gates, Ronaldo, who kicks the Aliens with his ball, Mike Tyson, and SATOCHI
           </p>
          </div>
          <div className="box5-card">
            <h3 className="box5-title">Shop</h3>
            <p className="box5-para">After completing a level and as a reward in tournaments, the player earns a Score, which can be converted to SpacePay and spent in the game. Shop for power-ups and Loot boxes containing Lifelines or more Power; once the score is converted to SpacePay, it can be converted back to score points.
            SpacePay will also include weekly and monthly promotions. In the Game, players will be able to purchase SpacePay at a reduced cost. This offer is strictly limited.
            Everything Elon Musk purchases in terms of weapons and ammunition may only be utilized in level mode, not challenger mode, to ensure that the playing conditions remain consistent for all challengers.
            Elon Musk works as a retailer in the Shop on Mars. The player can pay with various Crypto assets or Fiat money.
            When the player buys something in the shop, they receive not only the item purchased, but also the amount paid in Spacepay, which is instantly added to their wallet. As a result, their purchase will be an investment that they will not lose money on. The Shop displays the player's current energy, weapons, ammunition, and Credit score.
           </p>
          </div>
          <div className="box5-card">
            <h3 className="box5-title">Make Elon beautiful</h3>
            <p className="box5-para">
            In addition, the player can style their game character, Elon Musk, with different accessories:  Hat, joint, shoes, clothes, eyewear, etc.
           </p>
          </div>
          <div className="box5-card">
            <h3 className="box5-title">Single Player</h3>
            <p className="box5-para">
            Each level typically contains a fixed number of components, tasks, a goal, and one or more constraints and limitations.
            Elon Musk sits in his space X Mars Station, clutching a specific weapon in his hand, waiting for trolls to attack his Base at the start of each level.
           </p>
          </div>
          <div className="box5-card">
            <h3 className="box5-title">Challenge mode</h3>
            <p className="box5-para">
            The main page contains a link to the challenge mode. A random number generator (RNG) will be used as part of the challenge and an opponent will be chosen at random. In Challenge mode, the player uses the same weapons as in single-player mode to battle the opponent.
            The player will have access to NFTs Trolls to use against the challenger.
            Each time the gamer defeats the trolls of the challenger. They earn points and unlocks new NFTs Trolls. The new Trolls can still be used in battle against the challenger.
           </p>
          </div>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  )
}

export default MarsBase
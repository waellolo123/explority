import React from 'react'
import './help.css'
import team from '../../assets/manager.jpg'
import dev from '../../assets/Developer.jpg'
import graphic from '../../assets/graphic50.jpg'
import enginer from '../../assets/gaming.jpg'
import Slide from 'react-reveal/Slide';



const Help_us = () => {
  return (
    <div className='help_us'>
        <div className="help_us-title">About Us</div>
        <p className="helpTop-para">
        We're creating the best interactive entertainment experience by making games that changes the way people have fun.
             When you have fun doing something, you take it seriously, and we have a lot of fun doing what we do.
             We believe that imagination is more important than knowledge, because knowledge is limited. True creativity always comes when you lack something.
                </p>
        <h4 className="help_us-title">Help us to change the way people play</h4>
        <div className="help_us-container">
            <div className="help-top">
                <p className="helpTop-para">
                We are looking for nerds and only nerds who are crazy enough to fly to Mars. The important thing is to be eager to learn.  The boss is very nice and will never bug you. Ethnicity? Doesn't matter. Experience? You can earn it from us. Age? Maximum 420 Mars years. Payment? Definitely not a Fiat... Please don't push it.
                </p>
            </div>
            <div className="help-bottom">
                <div className="help-section">
                  <img src={team} alt="" className='helpSection-img'/>
                  <h2 className="helpS-title">Community Manager:</h2>
                  <p className="helpS-para">You have nothing to do but to lose time online everywhere? You definitely love communicating and developing yourself in a community? Did you know that you can earn money with it?</p>
                  <button className="helpS-btn">Apply</button>
                </div>
                <div className="help-section">
                <img src={dev} alt="" className='helpSection-img'/>
                  <h2 className="helpS-title">Game Developer:</h2>
                  <p className="helpS-para">Have you played enough Super Mario and had an Atari as a kid? Then we know you're the real deal. Don't forget to bring your crazy imagination with you.</p>
                  <button className="helpS-btn">Apply</button>
                </div>
                <div className="help-section">
                <img src={graphic} alt="" className='helpSection-img'/>
                  <h2 className="helpS-title">Graphic Designer</h2>
                  <p className="helpS-para">Hm, doesn't really pop yet, something is missing. It's just hard for us to put it into words, but I'm sure you can think of something.</p>
                  <button className="helpS-btn">Apply</button>
                </div>
                <div className="help-section">
                <img src={enginer} alt="" className='helpSection-img'/>
                  <h2 className="helpS-title">Gaming Quality Engineer</h2>
                  <p className="helpS-para">Do you know better? If you want to take benefit of the whole, you have to see the whole in the smallest details. We will give you a big magnifying glass and let you criticize everything. It will be fun!</p>
                  <button className="helpS-btn">Apply</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Help_us
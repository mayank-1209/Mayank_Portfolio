import React from 'react'
import './Hero.css'
import profile_img from '../../assets/file.svg'
import AnchorLink from "react-anchor-link-smooth-scroll"

const Hero = () => {
  return (
    <div id="home" className='hero'>
         <img width={250} src={profile_img} alt='' />
         <h1><span>I'm Mayank Yadav,</span> full stack developer.</h1>
         <p>I am a full stack developer from Kanpur,Uttar-Pradesh.</p>
        <div className="hero-action">
            <div className="hero-connect"> <AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
            <div className="hero-resume">My Resume</div>
        </div>
    </div>
  )
}

export default Hero
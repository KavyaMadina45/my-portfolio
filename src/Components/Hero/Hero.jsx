
import React from 'react'
import './Hero.css'
   // <-- add your image in assets
import profile from '../../assets/profile.jpg'
const Hero = () => {
  return (
    <div className='hero'>

      <div className='hero-left'>
        <h2>
          <span>Hi, I'm Kavya</span><br/> MERN Stack Developer
        </h2>

        <p>
          I build modern, responsive and user-friendly web applications 
          using MongoDB, Express, React and Node.js.
        </p>

        <div className='hero-action'>
          <div className='hero-connect'>Connect With Me</div>
          <div className='hero-resume'>Download Resume</div>
        </div>
      </div>

      <div className='hero-right'>
        <img src={profile} alt="Kavya profile" />
      </div>

    </div>
  )
}

export default Hero

import React from 'react'
import './About.css'
import about_profile from '../../assets/about_profile.png'
const About = () => {
  return (
    <div className='about'>
        <div className='about-title'>
            <h1>About me</h1>
        </div>
        <div className='about-sections'>
            <div className='about-left'>
                <img src={about_profile} alt=".."/>
            </div>
            <div className='about-right'>
                <div className='about-para'>
                    <p>
                    I am a passionate MERN Stack Developer and Computer Science student with a strong interest in building full-stack web applications that are efficient, scalable, and user-friendly. I work with MongoDB, Express.js, React.js, and Node.js to create complete end-to-end solutions, from designing responsive user interfaces to developing secure backend APIs.
                    </p>
                    
                </div>
                <div className='about-skills'>
                    <div className='about-skill'>
                    <p>HTML & CSS</p><hr style={{width:"80%"}}/>
                    </div>

                    <div className='about-skill'>
                    <p>REACT JS </p><hr style={{width:"60%"}}/>
                    </div>
                    <div className='about-skill'>
                    <p>JAVASCRIPT</p><hr style={{width:"70%"}}/>
                    </div>
                    <div className='about-skill'>
                    <p>NODE JS</p><hr style={{width:"60%"}}/>
                    </div>
                    <div className='about-skill'>
                    <p>MONGODB</p><hr style={{width:"80%"}}/>
                    </div>
                </div>

                
            </div>
        </div>
      
    </div>
  )
}

export default About

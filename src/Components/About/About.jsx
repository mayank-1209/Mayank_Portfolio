import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg' 
import profile_img from '../../assets/file.svg' 


const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
          <h1>About me</h1>
          <img src={theme_pattern} alt="" />
        </div>
        <div className="about-sections">
          <div className="about-left">
          <img width={400} src={profile_img} alt="" />
          </div>
          <div className="about-right">
            <div className="about-para">
              <p>I’m a passionate Full Stack Developer with hands-on experience in building dynamic, scalable web applications from the ground up. With a strong foundation in both frontend and backend technologies, I thrive in environments where problem-solving and innovation go hand-in-hand.</p>
              <p>I specialize in JavaScript frameworks like React.js and Node.js, and have worked extensively with databases such as MongoDB and MySQL. Whether it's crafting sleek user interfaces or architecting robust APIs, I bring a holistic approach to development with a focus on clean code, performance, and user experience..</p>
            </div>
            <div className="about-skills">
              <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}} /></div>
              <div className="about-skill"><p>REACT JS</p><hr style={{width:"70%"}} /></div>
              <div className="about-skill"><p>JAVASCRIPT</p><hr style={{width:"60%"}} /></div>             
              <div className="about-skill"><p>NodeJS & ExpressJS</p><hr style={{width:"50%"}} /></div>
              <div className="about-skill"><p>MongoDB & SQL</p><hr style={{width:"50%"}} /></div>
              <div className="about-skill"><p>C+</p><hr style={{width:"50%"}} /></div>
            </div>
          </div>
        </div>
        <div className="about-achievements">
          <div className="about-achievement">
            <h1>2+</h1>
            <p>YEARS OF EXPERIENCE</p>
          </div>
          <hr />
          <div className="about-achievement">
            <h1>5+</h1>
            <p>PROJECTS COMPLETED</p>
          </div>
          <hr />
          <div className="about-achievement">
            <h1>8+</h1>
            <p>HAPPY CLIENTS</p>
          </div>
        </div>
    </div>
    
  
  )
}

export default About
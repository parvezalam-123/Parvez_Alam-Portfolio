import React from 'react'
import { useTheme } from '../Context API/ThemeContext';
import { BsMoonStarsFill } from "react-icons/bs";
import { IoIosSunny } from "react-icons/io";
import "./home.css"
import { motion } from 'framer-motion';
import Typewriter from "typewriter-effect";
import Resume from "../assets/Parvez1.pdf"

const Home = () => {
  const [theme, setTheme] = useTheme()

  const handalTheme = () => {
    setTheme((prevState) => (prevState === 'light' ? 'dark' : 'light'))
  }

  return (
    <div>
      <div className='container-fluid home-container' id='home'>
        <div className='theme-btn' onClick={handalTheme}>
          {theme === 'light' ? (<BsMoonStarsFill size={26} className='light' />) : (<IoIosSunny size={26} className='dark' />)}
        </div>
        <div className='container home-content'>
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <h2>Hey! I'm Parvez Alam 🙂</h2>
            <h1>
              <Typewriter
                options={{
                  strings: ["I'm an Electrical Engineer 👷🏻‍♂️ &", " Artificial Intelligence and Machine Learning Engineer 🦾", "& MERN Stack Developer! 💻"],
                  autoStart: true,
                  loop: true,
                }}
              />
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            className='home-buttons'
          >
            <button className='btn btn-hire'>
              Hire Me
            </button>
            <a className='btn btn-cv' href={Resume} download="Resume is download">
              My Resume
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Home
import React from 'react';
import "./Menu.css";
import { motion } from 'framer-motion';
import image from "./image/Parvez-2 copy.jpg";
import { FcAbout, FcBiotech, FcBusinessContact, FcHome, FcPortraitMode, FcReadingEbook, FcVideoProjector, } from "react-icons/fc"
import { MdLightMode, MdNightlight } from "react-icons/md"
import { useTheme } from "../../Context API/ThemeContext";

const menuItemVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

function Menu({ toggle }) {
  const [theme, setTheme] = useTheme();

  // Function to handle theme change
  const handleThemeChange = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  // Function to handle smooth scrolling to sections
  const handleScroll = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {toggle ? (
        <>
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
            className="navbar-profil-pic"
          >
            <motion.img
              src={image}
              alt="profile-pic"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className='nav-items'
          >
            <div className='nav-item'>
              {[
                { icon: FcHome, text: 'Home', id: 'home' },
                { icon: FcAbout, text: 'About', id: 'about' },
                { icon: FcReadingEbook, text: 'Education', id: 'Education' },
                { icon: FcBiotech, text: 'Tech Stack', id: 'tech' },
                { icon: FcVideoProjector, text: 'Projects', id: 'project' },
                { icon: FcPortraitMode, text: 'Work Experience', id: 'workEx' },
                { icon: FcBusinessContact, text: 'Contact', id: 'Contact' }
              ].map((item, i) => (
                <motion.div
                  key={item.id}
                  custom={i}
                  variants={menuItemVariants}
                  initial="hidden"
                  animate="visible"
                  className='nav-link'
                  onClick={() => handleScroll(item.id)}
                  whileHover={{ x: 10, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <item.icon /> {item.text}
                </motion.div>
              ))}
              <motion.div
                custom={7}
                variants={menuItemVariants}
                initial="hidden"
                animate="visible"
                className='nav-link theme-toggle'
                onClick={handleThemeChange}
                whileHover={{ x: 10, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {theme === 'light' ? (
                  <>
                    <MdNightlight style={{ color: '#f29f67' }} /> Dark Mode
                  </>
                ) : (
                  <>
                    <MdLightMode style={{ color: '#f29f67' }} /> Light Mode
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>
        </>
      ) : (
        <>
          <div className='nav-items'>
            <div className='nav-item'>
              <motion.div
                className='nav-link'
                onClick={() => handleScroll('home')}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <FcHome title='Home' />
              </motion.div>
              <motion.div
                className='nav-link'
                onClick={() => handleScroll('about')}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <FcAbout title='About' />
              </motion.div>
              <motion.div
                className='nav-link'
                onClick={() => handleScroll('Education')}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <FcReadingEbook title='Education' />
              </motion.div>
              <motion.div
                className='nav-link'
                onClick={() => handleScroll('tech')}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <FcBiotech title='Tech Stack' />
              </motion.div>
              <motion.div
                className='nav-link'
                onClick={() => handleScroll('project')}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <FcVideoProjector title='Projects' />
              </motion.div>
              <motion.div
                className='nav-link'
                onClick={() => handleScroll('workEx')}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <FcPortraitMode title='Work Experience' />
              </motion.div>
              <motion.div
                className='nav-link'
                onClick={() => handleScroll('Contact')}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <FcBusinessContact title='Contact' />
              </motion.div>
              <motion.div
                className='nav-link theme-toggle'
                onClick={handleThemeChange}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                {theme === 'light' ? (
                  <MdNightlight title='Dark Mode' style={{ color: '#f29f67', fontSize: '30px' }} />
                ) : (
                  <MdLightMode title='Light Mode' style={{ color: '#f29f67', fontSize: '30px' }} />
                )}
              </motion.div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Menu;

import React from 'react'
import { FcPortraitMode } from "react-icons/fc";
import "./WorkEx.css"
import { motion } from 'framer-motion';

const WorkEx = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className='work' id='workEx'
      >
        <div className='container work-exp'>
          <h2 className='col-12 mt-3 mb-1 text-center text-uppercase'>Work Experience</h2>
          <hr />
          <div className="education-timeline">
            <div className="timeline-item" data-aos="fade-right" data-aos-duration="1000">
              <div className="timeline-icon" data-aos="zoom-in" data-aos-delay="200">
                <FcPortraitMode />
              </div>

              <div className="timeline-content" data-aos="slide-right" data-aos-delay="300">
                <h3>MERN Full Stack</h3>
                <h4>MongoDB, Express.js, React.js, Node.js</h4>
                <p className="timeline-date">Mar.2025 - Dec.2025</p>
                <h6>Analyze Infotech</h6>

                <p>
                  <li>
                    Developed a full-stack Hotel Booking application using the MERN stack (MongoDB, Express.js, React.js, Node.js).
                  </li>
                  <li>
                    Implemented secure user authentication and login system with protected routes.
                  </li>
                  <li>
                    Built advanced filtering features including price range and location-based hotel search.
                  </li>
                  <li>
                    Designed dynamic and responsive React.js UI for seamless user experience.
                  </li>
                  <li>
                    Created RESTful APIs using Node.js and Express.js for smooth frontend–backend communication.
                  </li>
                  <li>
                    Stored and managed all application data securely in MongoDB Atlas with optimized schemas.
                  </li>
                  <li>
                    Applied scalable backend architecture to ensure performance and maintainability.
                  </li>
                </p>
              </div>

            </div>

            <div className="timeline-item" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
              <div className="timeline-icon" data-aos="zoom-in" data-aos-delay="400">
                <FcPortraitMode />
              </div>
              <div className="timeline-content" data-aos="slide-left" data-aos-delay="500">
                <h3>Front-End Development</h3>
                <h4>HTML, CSS, Java Script</h4>
                <p className="timeline-date">2023-2024</p>
                <h6>Self Learning</h6>
                <p>
                  <li>
                    Advanced skills in HTML5 for creating well-structured, semantic, and accessible web pages.
                  </li>
                  <li>
                    Strong expertise in CSS3 for building responsive, mobile-first, and visually appealing user interfaces.
                  </li>
                  <li>
                    Proficient in JavaScript (ES6+) for developing interactive, dynamic, and user-friendly web applications.
                  </li>
                  <li>
                    Experience with DOM manipulation and event handling to enhance user interactions.
                  </li>
                  <li>
                    Applied modern layout techniques such as Flexbox and Grid for scalable and maintainable designs.
                  </li>
                  <li>
                    Implemented best practices in web performance and cross-browser compatibility.
                  </li>
                </p>
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </>
  )
}

export default WorkEx;
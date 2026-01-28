import React from 'react'
import Img from "../../Components//Menu//image/img copy.jpg"
import "./About.css"
import { motion } from 'framer-motion';

const About = () => {
    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className='about' id='about' data-aos="fade-up" data-aos-duration="1200"
            >
                <div className='row'>
                    <div className="col-md-6 col-xl-6 col-lg-6 col-xs-12 about-img" data-aos="zoom-in" data-aos-delay="200">
                        <img src={Img} alt='Profile_pic' />
                    </div>

                    <div className='col-md-6 col-xl-6 col-lg-6 col-xs-12 about-content' data-aos="fade-left" data-aos-delay="400">
                        <h1 data-aos="fade-down" data-aos-delay="600">About ME !</h1>
                        <p data-aos="fade-up" data-aos-delay="800">My name is Parvez Alam. I have completed a Diploma in Electrical Engineering, which gave me a strong foundation in core engineering principles, problem-solving, and analytical thinking. To further expand my technical expertise and align with emerging technologies, I pursued and successfully completed B.Tech in Computer Science Engineering with specialization in Artificial Intelligence and Machine Learning (AI & ML).

                            With a background that bridges electrical engineering and computer science, I bring a multidisciplinary approach to technology. During my academic journey, I developed a deep interest in software development, AI-driven solutions, and modern web technologies. I have hands-on experience with programming concepts, logical thinking, and building practical projects.

                            I am passionate about learning new technologies, improving my skills continuously, and applying my knowledge to solve real-world problems. I am a motivated, adaptable, and detail-oriented individual who enjoys working in collaborative environments and taking on new challenges.

                            My goal is to grow as a software engineer / AI & ML professional, contribute to innovative projects, and build impactful solutions that create real value.
                        </p>
                    </div>
                </div>
            </motion.div>
        </>
    )
}

export default About
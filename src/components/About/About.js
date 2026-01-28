import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section className="about section" id="about">
            <div className="container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={containerVariants}
                >
                    <motion.h2 className="section-title" variants={itemVariants}>
                        About Me
                    </motion.h2>

                    <div className="about-content">
                        <motion.div className="about-text" variants={itemVariants}>
                            <p>
                                I'm a passionate <span className="highlight">Full Stack Developer</span> and{' '}
                                <span className="highlight">AI/ML Engineer</span> with a strong foundation in modern web technologies.
                            </p>
                            <p>
                                Completed B.Tech in Computer Science with specialization in Artificial Intelligence
                                and Machine Learning at Khwaja Moinuddin Chishti Language University, Lucknow in 2025.
                            </p>
                            <p>
                                I love creating beautiful, functional, and user-friendly applications that solve real-world problems.
                                My expertise spans across the MERN stack and cutting-edge AI/ML technologies.
                            </p>

                            <div className="about-stats">
                                <div className="stat-card glass-card">
                                    <h3>5+</h3>
                                    <p>Personal Projects</p>
                                </div>
                                <div className="stat-card glass-card">
                                    <h3>1+</h3>
                                    <p>Years Experience</p>
                                </div>
                                <div className="stat-card glass-card">
                                    <h3>9+</h3>
                                    <p>Technologies</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div className="about-image" variants={itemVariants}>
                            <div className="image-wrapper">
                                <div className="image-glow"></div>
                                <img
                                    src="/assets/My Img.jpg"
                                    alt="Parvez Alam"
                                />
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    const cursorRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (cursorRef.current) {
                cursorRef.current.style.left = e.clientX + 'px';
                cursorRef.current.style.top = e.clientY + 'px';
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.6, -0.05, 0.01, 0.99],
            },
        },
    };

    return (
        <section className="hero" id="home">
            <div className="cursor-glow" ref={cursorRef}></div>

            <motion.div
                className="hero-container"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div className="hero-content" variants={itemVariants}>
                    <motion.p className="hero-greeting" variants={itemVariants}>
                        Hi, I'm
                    </motion.p>

                    <motion.h1 className="hero-name" variants={itemVariants}>
                        Parvez Alam
                    </motion.h1>

                    <motion.div className="hero-title" variants={itemVariants}>
                        <span className="typing-text">
                            Full Stack Developer
                        </span>
                    </motion.div>

                    <motion.p className="hero-description" variants={itemVariants}>
                        Crafting beautiful digital experiences with modern web technologies.
                        Specialized in MERN Stack, AI/ML.
                    </motion.p>

                    <motion.div className="hero-buttons" variants={itemVariants}>
                        <a href="#projects" className="btn btn-primary">
                            View My Work
                        </a>
                        <a href="/assets/Parvez_Resume.pdf" download="Parvez_Alam_Resume.pdf" className="btn btn-outline">
                            Download Resume
                        </a>
                        <a href="#contact" className="btn btn-primary">
                            Hire Me
                        </a>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    variants={itemVariants}
                >
                    <div className="floating-shape shape-1"></div>
                    <div className="floating-shape shape-2"></div>
                    <div className="floating-shape shape-3"></div>
                </motion.div>
            </motion.div>

            <div className="scroll-indicator">
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
                <p>Scroll Down</p>
            </div>
        </section>
    );
};

export default Hero;

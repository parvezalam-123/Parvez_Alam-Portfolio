import React from 'react';
import { motion } from 'framer-motion';
import './TextAnimation.css';

/**
 * Animated text with character-by-character reveal
 */
const TextAnimation = ({ text, delay = 0, className = '' }) => {
    const words = text.split(' ');

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: delay },
        }),
    };

    const child = {
        hidden: {
            opacity: 0,
            y: 20,
            rotateX: -90,
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.div
            className={`text-animation ${className}`}
            variants={container}
            initial="hidden"
            animate="visible"
        >
            {words.map((word, index) => (
                <motion.span key={index} className="word-wrapper">
                    {word.split('').map((char, charIndex) => (
                        <motion.span key={charIndex} variants={child} className="char">
                            {char}
                        </motion.span>
                    ))}
                    <span className="space">&nbsp;</span>
                </motion.span>
            ))}
        </motion.div>
    );
};

export default TextAnimation;

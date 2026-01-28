import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Card3D.css';

/**
 * 3D Card with flip animation
 */
const Card3D = ({ front, back, className = '' }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div className={`card-3d-container ${className}`}>
            <motion.div
                className="card-3d"
                onClick={() => setIsFlipped(!isFlipped)}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
                whileHover={{ scale: 1.05, rotateZ: isFlipped ? 0 : 2 }}
                whileTap={{ scale: 0.95 }}
            >
                <div className="card-3d-front">{front}</div>
                <div className="card-3d-back">{back}</div>
            </motion.div>
        </div>
    );
};

export default Card3D;

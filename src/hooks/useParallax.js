import { useState, useEffect } from 'react';
import { throttle } from '../utils/helpers';

/**
 * Custom hook for mouse-based parallax effect
 */
export const useParallax = (strength = 20) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const updatePosition = throttle((e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * strength;
            const y = (e.clientY / window.innerHeight - 0.5) * strength;
            setPosition({ x, y });
        }, 50);

        window.addEventListener('mousemove', updatePosition);
        return () => window.removeEventListener('mousemove', updatePosition);
    }, [strength]);

    return position;
};

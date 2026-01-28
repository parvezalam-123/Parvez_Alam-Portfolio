import { useState, useEffect } from 'react';
import { throttle } from '../utils/helpers';

/**
 * Custom hook for scroll position and progress
 */
export const useScroll = () => {
    const [scrollY, setScrollY] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [scrollDirection, setScrollDirection] = useState('down');

    useEffect(() => {
        let lastScrollY = window.pageYOffset;

        const updateScroll = throttle(() => {
            const currentScrollY = window.pageYOffset;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = scrollHeight > 0 ? currentScrollY / scrollHeight : 0;

            setScrollY(currentScrollY);
            setScrollProgress(progress);
            setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
            lastScrollY = currentScrollY;
        }, 100);

        window.addEventListener('scroll', updateScroll, { passive: true });
        return () => window.removeEventListener('scroll', updateScroll);
    }, []);

    return { scrollY, scrollProgress, scrollDirection };
};

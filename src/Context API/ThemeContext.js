import React, { useContext, useEffect } from 'react'
import { useState, createContext } from 'react'
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
    // Initialize theme from localStorage or default to 'light'
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('portfolio-theme');
        return savedTheme || 'light';
    });

    // Persist theme changes to localStorage
    useEffect(() => {
        localStorage.setItem('portfolio-theme', theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={[theme, setTheme]}>
            {children}
        </ThemeContext.Provider>
    )
}
// costum hook

const useTheme = () => useContext(ThemeContext);
export { useTheme, ThemeProvider };
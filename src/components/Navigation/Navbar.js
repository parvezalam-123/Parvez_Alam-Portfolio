import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { useTheme } from '../../Context API/ThemeContext';
import { FaHome, FaUser, FaGraduationCap, FaCode, FaProjectDiagram, FaEnvelope, FaSun, FaMoon } from 'react-icons/fa';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [theme, setTheme] = useTheme();

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    useEffect(() => {
        const handleScroll = () => {
            // Update active section based on scroll position
            const sections = ['home', 'about', 'education', 'skills', 'projects', 'contact'];
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 200 && rect.bottom >= 200;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navItems = [
        { id: 'home', label: 'Home', icon: FaHome },
        { id: 'about', label: 'About', icon: FaUser },
        { id: 'education', label: 'Education', icon: FaGraduationCap },
        { id: 'skills', label: 'Skills', icon: FaCode },
        { id: 'projects', label: 'Projects', icon: FaProjectDiagram },
        { id: 'contact', label: 'Contact', icon: FaEnvelope },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Profile Image */}
                <div className="navbar-logo">
                    <img src="/assets/Parvez-2.jpg" alt="Parvez Alam" className="logo-image" />
                </div>

                {/* Navigation Icons */}
                <ul className="navbar-menu">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <li key={item.id}>
                                <button
                                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                                    onClick={() => scrollToSection(item.id)}
                                    title={item.label}
                                >
                                    <Icon className="nav-icon" />
                                    <span className="nav-label">{item.label}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>

                {/* Theme Toggle Button */}
                <button
                    className="nav-link theme-toggle"
                    onClick={toggleTheme}
                    title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                >
                    {theme === 'light' ? <FaMoon className="nav-icon" /> : <FaSun className="nav-icon" />}
                    <span className="nav-label">{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;

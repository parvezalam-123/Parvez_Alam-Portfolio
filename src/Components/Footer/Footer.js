import React from 'react';
import './Footer.css';
import { useTheme } from '../../Context API/ThemeContext';
import { FaHeart, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    const [theme] = useTheme();

    return (
        <footer className="footer-container">
            {/* Animated Gradient Divider */}
            <div className="footer-divider"></div>

            <div className="footer-content">
                {/* Social Media Links */}
                <div className="footer-social">
                    <a href="https://github.com/parvezalam-123" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                        <FaGithub size={24} className="social-icon" />
                        <span>GitHub</span>
                    </a>
                    <a href="https://www.linkedin.com/in/prvx/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                        <FaLinkedin size={24} className="social-icon" />
                        <span>LinkedIn</span>
                    </a>
                    <a href="mailto:parvezalam.dev@gmail.com" className="social-link" aria-label="Email">
                        <FaEnvelope size={24} className="social-icon" />
                        <span>Email</span>
                    </a>
                </div>

                {/* Bottom Section - Copyright */}
                <div className="footer-bottom">
                    <div className="footer-text">
                        <p>Made with <FaHeart className="heart" /> by <strong>Parvez Alam</strong></p>
                    </div>
                    <div className="footer-copyright">
                        <p>&copy; 2026 All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

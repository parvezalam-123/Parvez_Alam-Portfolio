import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './NotFound.css';

const NotFound = () => {
    return (
        <section className="not-found">
            <div className="not-found-container">
                <motion.div
                    className="not-found-content"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.h1
                        className="error-code"
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        404
                    </motion.h1>

                    <h2>Page Not Found</h2>

                    <p>
                        Oops! The page you're looking for doesn't exist.
                        It might have been moved or deleted.
                    </p>

                    <Link to="/" className="btn btn-primary">
                        Back to Home
                    </Link>
                </motion.div>

                <div className="not-found-animation">
                    <div className="floating-shape shape-1"></div>
                    <div className="floating-shape shape-2"></div>
                    <div className="floating-shape shape-3"></div>
                </div>
            </div>
        </section>
    );
};

export default NotFound;

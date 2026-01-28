import React from "react";
import img from "../../assets/My Img.jpg"
import img2 from "../../assets/Login.jpg"
import img3 from "../../assets/hotel-booking-hero.png"
import "./Projects.css"
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3
        }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
};

const Projects = () => {
    return (
        <>
            <div className='container project' id="project">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className='col-12 mt-3 mb-1 text-center text-uppercase'>Top Recent Projects</h2>
                    <hr />
                    <p className='pb-3 text-center'>👉 Here My top-3 recent Projects with live links and source code.</p>
                </motion.div>
                {/* Card Design */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className='row' id='ads'
                >
                    <motion.div
                        className='col-md-4'
                        variants={cardVariants}
                        data-aos="flip-left"
                        data-aos-duration="1000"
                    >
                        <motion.div
                            className='card rounded'
                            whileHover={{
                                y: -10,
                                boxShadow: "0px 15px 40px rgba(0,0,0,0.3)",
                                scale: 1.02
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className='card-image'>
                                <span className='card-notify-badge'>Front-end</span>
                                <img src={img} alt='Projrct 1' />
                            </div>
                            <div className='card-image-overly m-auto mt-3'>
                                <span className='card-detail-badge'>HTML5</span>
                                <span className='card-detail-badge'>CSS3</span>
                                <span className='card-detail-badge'>Java-script</span>
                            </div>
                            <div className='data'>
                                <div className='title'>
                                    <h5 className='text-uppercase'>Sara e-commerce</h5>
                                    <p className="ml-2 text-center">Sara E-Commerce is a web-based shopping platform that enables users to browse, search, and order products with ease. The system includes an admin dashboard where administrators can manage products, orders, users, and customer reviews.</p>
                                </div>
                                <motion.a
                                    className='btn'
                                    href='https://sara-ecomerce.netlify.app/'
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    View
                                </motion.a>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Login Page */}
                    <motion.div
                        className='col-md-4'
                        variants={cardVariants}
                        data-aos="zoom-in"
                        data-aos-duration="1000"
                        data-aos-delay="200"
                    >
                        <motion.div
                            className='card rounded'
                            whileHover={{
                                y: -10,
                                boxShadow: "0px 15px 40px rgba(0,0,0,0.3)",
                                scale: 1.02
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className='card-image'>
                                <span className='card-notify-badge'>Front-end</span>
                                <img src={img2} alt='Projrct 1' />
                            </div>
                            <div className='card-image-overly m-auto mt-3'>
                                <span className='card-detail-badge'>HTML5</span>
                                <span className='card-detail-badge'>CSS3</span>
                            </div>
                            <div className='data'>
                                <div className='title'>
                                    <h5 className='text-uppercase'>Login Page</h5>
                                    <p className="ml-3 text-center">Login Page is a secure web-based system that allows users to sign in and access personalized features. It includes authentication and user role management to ensure safe access to the application. Designed with simplicity and security in mind.</p>
                                </div>
                                <motion.a
                                    className='btn'
                                    href='https://animated-panda-e74601.netlify.app/?#'
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    View
                                </motion.a>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Hotel Booking Page */}
                    <motion.div
                        className='col-md-4'
                        variants={cardVariants}
                        data-aos="flip-right"
                        data-aos-duration="1000"
                        data-aos-delay="400"
                    >
                        <motion.div
                            className='card rounded'
                            whileHover={{
                                y: -10,
                                boxShadow: "0px 15px 40px rgba(0,0,0,0.3)",
                                scale: 1.02
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className='card-image'>
                                <span className='card-notify-badge'>Full Stack</span>
                                <img src={img3} alt='Projrct 1' />
                            </div>
                            <div className='card-image-overly m-auto mt-3'>
                                <span className='card-detail-badge'>MERN</span>
                                <span className='card-detail-badge'>REACT JSX</span>
                                <span className='card-detail-badge'>Mongo DB</span>
                            </div>
                            <div className='data'>
                                <div className='title'>
                                    <h5 className='text-uppercase'>Hotel-Booking</h5>
                                    <p className=" ml-2 text-center">Hotel Booking is a web-based platform that allows users to search and book hotels based on location, price range, and availability. The system includes an admin panel where administrators can manage hotels, bookings, users, and reviews.</p>
                                </div>
                                <motion.a
                                    className='btn'
                                    href='https://hotel-booking-3i1d.onrender.com/'
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    View
                                </motion.a>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </>
    )
}

export default Projects
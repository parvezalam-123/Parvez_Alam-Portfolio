import React from 'react'
import { FaLinkedin } from "react-icons/fa"
import { FaGithub } from "react-icons/fa"
import photo from "../../assets/contact-us.jpg"
import "./Contact.css"
import { motion } from 'framer-motion';
const Contact = () => {
    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className='  contact' id='Contact' data-aos="fade-up" data-aos-duration="1000"
            >
                <div className=' card card0 border-0'>
                    <div className='row'>
                        <motion.div
                            className='col-md-6 col-lg-6 col-xl-6 col-sm-12'
                            data-aos="fade-right"
                            data-aos-delay="200"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className='card1'>
                                <div className='row border-line'>
                                    <motion.img
                                        src={photo}
                                        alt='contact'
                                        className='image'
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            className='col-lg-6 col-md-6'
                            data-aos="fade-left"
                            data-aos-delay="400"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            <div className='card2 d-flex card border-0 px-4 py-5'>
                                <div className='row'>
                                    <div className='row'>
                                        <h3>Contact with
                                            <motion.a
                                                href='https://www.linkedin.com/in/prvx/'
                                                whileHover={{ scale: 1.2, rotate: 5 }}
                                                transition={{ type: "spring", stiffness: 400 }}
                                            >
                                                <FaLinkedin color='blue' size={36} className='ms-2' />
                                            </motion.a>
                                            <motion.a
                                                href='https://github.com/parvezalam-123'
                                                whileHover={{ scale: 1.2, rotate: -5 }}
                                                transition={{ type: "spring", stiffness: 400 }}
                                            >
                                                <FaGithub color='black' size={36} className='ms-2' />
                                            </motion.a>
                                        </h3>
                                    </div>
                                    <div className='row px-3 mb-4'>
                                        <div className='line' />
                                        <small className='or text-center'>OR</small>
                                        <div className='line' />
                                    </div>
                                    <div className='row px-3'>
                                        <input type='text' name='name' placeholder='Write Your Name' className='mb-3' />
                                        <input type='email' name='email' placeholder='Write Your Email' className='mb-3' />
                                        <textarea type='text' name='msg' placeholder='Write Your Message' className='mb-3' />
                                        <motion.button
                                            type='submit'
                                            className='button'
                                            whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" }}
                                            whileTap={{ scale: 0.95 }}
                                            transition={{ type: "spring", stiffness: 400 }}
                                        >
                                            SEND MESSAGE
                                        </motion.button>
                                    </div>
                                </div>
                            </div>

                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </>
    )
}

export default Contact
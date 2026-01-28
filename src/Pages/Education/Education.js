import React from "react";
import { MdSchool } from "react-icons/md";
import "./Education.css";
import { motion } from 'framer-motion';

const Education = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="container education" id="Education"
      >
        <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
          Education Details
        </h2>
        <hr />

        <div className="education-timeline">
          <div className="timeline-item" data-aos="fade-right" data-aos-duration="1000">
            <div className="timeline-icon" data-aos="zoom-in" data-aos-delay="200">
              <MdSchool />
            </div>
            <div className="timeline-content" data-aos="slide-right" data-aos-delay="300">
              <h3>B.Tech in Computer Science Engineering</h3>
              <h4>Specialization: Artificial Intelligence & Machine Learning</h4>
              <p className="timeline-date">2022 - 2025</p>
              <h4>Khwaja Moinuddin Chishti Language University, Lucknow</h4>
              <p>
                Completed B.Tech with specialization in AI & ML, gaining expertise in
                machine learning algorithms, deep learning, data science, and modern
                software development practices.
              </p>
            </div>
          </div>

          <div className="timeline-item" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
            <div className="timeline-icon" data-aos="zoom-in" data-aos-delay="400">
              <MdSchool />
            </div>
            <div className="timeline-content" data-aos="slide-left" data-aos-delay="500">
              <h3>Diploma in Electrical Engineering</h3>
              <h4>Foundation in Core Engineering</h4>
              <p className="timeline-date">2019 - 2022</p>
              <h4>Banaras Institute of Polytechnic & Engineering, Varanasi</h4>
              <p>
                Built a strong foundation in electrical engineering principles,
                problem-solving, and analytical thinking. This background provides
                a unique multidisciplinary approach to technology.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Education;

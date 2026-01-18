import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="container-xxl py-5 about-section">
      <div className="container">
        <div className="row g-5 align-items-center">
          
          {/* Left: Images Section */}
          <div className="col-lg-6 wow zoomIn" data-wow-delay="0.1s">
            <div className="about-img-container">
              <img
                className="img-fluid about-img-1 rounded shadow-sm"
                src="/img/about-1.jpg" 
                alt="Architecture"
              />
              <img
                className="img-fluid about-img-2 rounded shadow"
                src="/img/about-2.jpg" 
                alt="Architecture Design"
              />
            </div>
          </div>

          {/* Right: Content Section */}
          <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.5s">
            <h4 className="section-title text-uppercase mb-3">About Us</h4>
            <h1 className="display-5 mb-4 hero-title">
              A Creative Architecture Agency For Your Dream Home
            </h1>
            <p className="mb-4 text-muted">
              We bring 25 years of mastery in creating architectural wonders. 
              Our designs are not just structures; they are reflections of your dreams 
              crafted with precision and innovation.
            </p>
            
            {/* Dynamic Experience Box */}
            <div className="d-flex align-items-center mb-5">
              <div className="experience-box d-flex align-items-center justify-content-center shadow-sm">
                <h1 className="display-1 mb-0 fw-bold experience-number">25</h1>
              </div>
              <div className="ps-4 border-start border-3 border-primary-custom ms-2">
                <h3 className="experience-label mb-0">Years</h3>
                <h3 className="experience-label mb-0">Working</h3>
                <h3 className="experience-label mb-0">Experience</h3>
              </div>
            </div>

            <a href="#projects" className="btn btn-primary-custom py-3 px-5 shadow-sm">
                Read More <i className="fa fa-arrow-right ms-2"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
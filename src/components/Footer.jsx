import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="container-fluid bg-dark text-body footer mt-5 pt-5 px-0 wow fadeIn" data-wow-delay="0.1s">
      <div className="container py-5">
        <div className="row g-5">
          
          {/* Address Section */}
          <div className="col-lg-3 col-md-6">
            <h3 className="text-light mb-4 footer-heading">Address</h3>
            <p className="mb-2"><i className="fa fa-map-marker-alt footer-icon me-3"></i>Sinnar, Nashik, Maharashtra.</p>
            <p className="mb-2"><i className="fa fa-phone-alt footer-icon me-3"></i>+91 9665022283</p>
            <p className="mb-2"><i className="fa fa-envelope footer-icon me-3"></i>surajugale336@gmail.com</p>
            <div className="d-flex pt-2 justify-content-start mobile-center">
              <a className="btn btn-square footer-social-btn me-2" href="#"><i className="fab fa-twitter"></i></a>
              <a className="btn btn-square footer-social-btn me-2" href="#"><i className="fab fa-facebook-f"></i></a>
              <a className="btn btn-square footer-social-btn me-2" href="#"><i className="fab fa-youtube"></i></a>
              <a className="btn btn-square footer-social-btn me-0" href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

          {/* Services Section */}
          <div className="col-lg-3 col-md-6">
            <h3 className="text-light mb-4 footer-heading">Services</h3>
            <a className="btn btn-link footer-link" href="#"><i className="fa fa-chevron-right me-2"></i>Architecture</a>
            <a className="btn btn-link footer-link" href="#"><i className="fa fa-chevron-right me-2"></i>3D Animation</a>
            <a className="btn btn-link footer-link" href="#"><i className="fa fa-chevron-right me-2"></i>House Planning</a>
            <a className="btn btn-link footer-link" href="#"><i className="fa fa-chevron-right me-2"></i>Interior Design</a>
            <a className="btn btn-link footer-link" href="#"><i className="fa fa-chevron-right me-2"></i>Construction</a>
          </div>

          {/* Quick Links Section */}
          <div className="col-lg-3 col-md-6">
            <h3 className="text-light mb-4 footer-heading">Quick Links</h3>
            <a className="btn btn-link footer-link" href="#"><i className="fa fa-chevron-right me-2"></i>About Us</a>
            <a className="btn btn-link footer-link" href="#"><i className="fa fa-chevron-right me-2"></i>Contact Us</a>
            <a className="btn btn-link footer-link" href="#"><i className="fa fa-chevron-right me-2"></i>Our Services</a>
            <a className="btn btn-link footer-link" href="#"><i className="fa fa-chevron-right me-2"></i>Terms & Condition</a>
          </div>

          {/* Newsletter Section */}
          <div className="col-lg-3 col-md-6">
            <h3 className="text-light mb-4 footer-heading">Newsletter</h3>
            <p className="footer-text mb-4">Stay updated with our latest architectural designs and news.</p>
            <div className="position-relative mx-auto newsletter-form">
              <input className="form-control bg-transparent w-100 py-3 ps-4 pe-5 text-white" type="email" placeholder="Your email" />
              <button type="button" className="btn btn-brown-footer py-2 position-absolute top-0 end-0 mt-2 me-2">SignUp</button>
            </div>
          </div>

        </div>
      </div>

      {/* Copyright Section */}
      <div className="container-fluid copyright-section py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy; <a className="footer-site-link" href="#">Dev Yogi</a>, All Right Reserved.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
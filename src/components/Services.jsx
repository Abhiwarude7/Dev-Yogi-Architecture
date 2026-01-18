import React from "react";
import "./Services.css";

const Services = () => {
  const serviceData = [
    { id: 1, title: "Architecture", icon: "img/icons/icon-5.png", img: "img/service-1.jpg" },
    { id: 2, title: "3D Animation", icon: "img/icons/icon-6.png", img: "img/service-2.jpg" },
    { id: 3, title: "House Planning", icon: "img/icons/icon-7.png", img: "img/service-3.jpg" },
    { id: 4, title: "Interior Design", icon: "img/icons/icon-8.png", img: "img/service-4.jpg" },
    { id: 5, title: "Renovation", icon: "img/icons/icon-9.png", img: "img/service-5.jpg" },
    { id: 6, title: "Construction", icon: "img/icons/icon-10.png", img: "img/service-1.jpg" },
  ];

  return (
    <div className="container-xxl py-5">
      <div className="container">
        {/* Header Section */}
        <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '600px' }}>
          <h4 className="section-title text-uppercase">Our Services</h4>
          <h1 className="display-5 mb-4 fw-bold hero-title">We Focused On Modern Architecture And Interior Design</h1>
        </div>

        {/* Services Grid */}
        <div className="row g-4">
          {serviceData.map((service, index) => (
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={`${0.1 * (index + 1)}s`} key={service.id}>
              <div className="service-item d-flex flex-column justify-content-center text-center">
                {/* Background Image */}
                <img className="bg-img" src={service.img} alt={service.title} />
                
                <div className="service-text p-5">
                  <div className="icon-container mb-4 mx-auto">
                    <img className="icon-img" src={service.icon} alt="Icon" />
                  </div>
                  <h3 className="mb-3 service-name">{service.title}</h3>
                  <p className="mb-4 description">Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.</p>
                  
                  {/* Read More Plus Button - Matches Screenshot 120742 */}
                  <div className="read-more-wrapper">
                    <a className="btn-read-more" href="#">
                      <span className="plus-box"><i className="fa fa-plus"></i></span>
                      <span className="text-box">Read More</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
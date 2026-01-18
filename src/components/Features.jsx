import React from "react";
import "./Features.css";

const Features = () => {
  const featuresList = [
    {
      id: 1,
      title: "Design Approach",
      icon: "img/icons/icon-2.png",
      desc: "Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.",
    },
    {
      id: 2,
      title: "Innovative Solutions",
      icon: "img/icons/icon-3.png",
      desc: "Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.",
    },
    {
      id: 3,
      title: "Project Management",
      icon: "img/icons/icon-4.png",
      desc: "Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.",
    },
  ];

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5">
          {/* Left Content Section */}
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <h4 className="section-title text-primary text-uppercase mb-3">Why Choose Us!</h4>
            <h1 className="display-5 mb-4 fw-bold hero-title">
              Why You Should Trust Us? Learn More About Us!
            </h1>
            <p className="mb-4 text-muted">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. 
              Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet.
            </p>
            
            <div className="row g-4">
              {featuresList.map((feature) => (
                <div className="col-12" key={feature.id}>
                  <div className="d-flex align-items-start">
                    <img className="flex-shrink-0" src={feature.icon} alt="Icon" style={{width: '45px'}} />
                    <div className="ms-4">
                      <h3 className="feature-h3 mb-2">{feature.title}</h3>
                      <p className="mb-0 text-muted">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Overlapping Images Section */}
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.5s">
            <div className="feature-img-wrapper position-relative h-100">
              {/* Brown Background Frame */}
              <div className="feature-frame position-absolute"></div>
              
              {/* Image 1 (Top Left) */}
              <div className="f-img-one position-absolute">
                <img className="img-fluid bg-white" src="img/about-2.jpg" alt="Feature 1" />
              </div>

              {/* Image 2 (Bottom Right Overlap) */}
              <div className="f-img-two position-absolute">
                <img className="img-fluid bg-white p-3" src="img/about-1.jpg" alt="Feature 2" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
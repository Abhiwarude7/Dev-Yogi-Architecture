import React from "react";
import "./HeroCarousel.css";

const HeroCarousel = () => {
  const slides = [
    { id: 1, img: "img/carousel-1.jpg", title: "Best Architecture And Interior Design Services" },
    { id: 2, img: "img/carousel-2.jpg", title: "Modern Interior Design Solutions" }
  ];

  return (
    <div className="container-fluid p-0 pb-5">
      <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="5000">
        
        {/* Indicators */}
        <div className="carousel-indicators vertical-indicators">
          {slides.map((s, i) => (
            <button key={s.id} type="button" data-bs-target="#heroCarousel" data-bs-slide-to={i} className={i === 0 ? "active" : ""} aria-current={i === 0 ? "true" : "false"}>
              <img src={s.img} alt={`thumb-${s.id}`} />
            </button>
          ))}
        </div>

        {/* Inner Slides */}
        <div className="carousel-inner">
          {slides.map((s, i) => (
            <div key={s.id} className={`carousel-item ${i === 0 ? "active" : ""}`}>
              <img src={s.img} className="d-block w-100" alt="slide" />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row justify-content-start">
                    {/* col-10 col-lg-8 वापरल्याने मोबाईलवर मजकूर काठाला टेकणार नाही */}
                    <div className="col-10 col-md-8 text-start px-4 px-md-0">
                      <h1 className="display-4 display-md-1 fw-bold mb-4 hero-title text-white">
                        {s.title}
                      </h1>
                      <p className="fs-6 fs-md-5 text-white mb-4 pb-2 pb-md-3">
                        Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no.
                      </p>
                      <a href="#" className="btn py-2 py-md-3 px-4 px-md-5 text-white" style={{ backgroundColor: '#b78d65', borderRadius: '0' }}>
                        Read More
                      </a>
                    </div>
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

export default HeroCarousel;
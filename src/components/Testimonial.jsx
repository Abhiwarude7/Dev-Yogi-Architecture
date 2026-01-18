import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "./Testimonial.css";

const testimonials = [
  {
    id: 1,
    text: "Clita clita tempor justo dolor ipsum amet kasd amet duo justo duo duo labore sed sed. Magna ut diam sit et amet stet eos sed clita erat magna elitr erat sit sit erat at rebum justo sea clita.",
    name: "Amol Tambe",
    role: "Profession",
    image: "/img/testimonial-1.jpg",
    sideImgLeft: "/img/testimonial-2.jpg",
    sideImgRight: "/img/testimonial-3.jpg",
  },
  //
];

const Testimonial = () => {
  return (
    <div className="container-xxl py-5">
      <div className="container">
        {/* Heading Section */}
        <div className="text-center mx-auto mb-5 wow fadeInUp" style={{ maxWidth: 600 }}>
          <h4 className="section-title text-uppercase">Testimonial</h4>
          <h1 className="display-5 mb-4 hero-title">
            Thousands Of Customers Who Trust Us And Our Services
          </h1>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Pagination, Autoplay, EffectFade]}
          effect={'fade'}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          loop
          className="testimonial-swiper"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="testimonial-content text-center">
                {/* Images Group - Matches Screenshot Layout */}
                <div className="d-flex align-items-center justify-content-center mb-4">
                  <img src={item.sideImgLeft} className="side-img left rounded" alt="client" />
                  <div className="main-img-container mx-3">
                    <img src={item.image} className="main-img rounded" alt="client-main" />
                    <div className="quote-icon">
                      <i className="fa fa-quote-left"></i>
                    </div>
                  </div>
                  <img src={item.sideImgRight} className="side-img right rounded" alt="client" />
                </div>

                <p className="fs-5 mb-4 testimonial-text">{item.text}</p>
                <h3 className="mb-1 client-name">{item.name}</h3>
                <span className="client-role">{item.role}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonial;
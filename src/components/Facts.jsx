import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import "./Facts.css";

const factsData = [
  {
    id: 1,
    title: "Projects Completed",
    number: 250,
    suffix: "+",
    icon: "/img/icons/icon-2.png",
    delay: "0.1s",
    color: "#b78d65"
  },
  {
    id: 2,
    title: "Happy Clients",
    number: 180,
    suffix: "+",
    icon: "/img/icons/icon-3.png",
    delay: "0.3s",
    color: "#2c3e50"
  },
  {
    id: 3,
    title: "Design Awards",
    number: 15,
    suffix: "",
    icon: "/img/icons/icon-4.png",
    delay: "0.5s",
    color: "#8e44ad"
  },
];

const Facts = () => {
  const { ref, inView } = useInView({
    triggerOnce: true, // ॲनिमेशन फक्त एकदाच व्हावे म्हणून
    threshold: 0.3,    // जेव्हा ३०% सेक्शन दिसेल तेव्हा सुरू होईल
  });

  return (
    <div className="container-xxl py-5" ref={ref}>
      <div className="container pt-5">
        <div className="row g-4">
          {factsData.map((item) => (
            <div
              key={item.id}
              className="col-lg-4 col-md-6 wow fadeInUp"
              data-wow-delay={item.delay}
            >
              <div className="fact-item text-center bg-white h-100 p-5 pt-0 shadow rounded position-relative overflow-hidden">
                <div className="card-top-bar" style={{ backgroundColor: item.color }}></div>
                
                <div className="fact-icon-container mb-4">
                  <div className="icon-box shadow-sm">
                    <img src={item.icon} alt={item.title} className="img-fluid" />
                  </div>
                </div>
                
                {/* Number Animation */}
                <h2 className="display-4 fw-bold fact-number" style={{ color: item.color }}>
                  {inView ? <CountUp start={0} end={item.number} duration={3} /> : "0"}
                  {item.suffix}
                </h2>

                <h4 className="mb-3 fact-title">{item.title}</h4>
                <p className="mb-0 text-muted">Quality and excellence in every square foot we design.</p>
                
                <div className="hover-overlay" style={{ backgroundColor: item.color }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Facts;
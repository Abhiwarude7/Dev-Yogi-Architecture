import React, { useState } from "react";
import "./Projects.css";

const projectData = [
  {
    id: 1,
    title: "01. Modern Complex",
    image: "/img/project-1.jpg",
    heading: "25 Years Of Experience In Architecture Industry",
    description: "Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet.",
    features: ["Design Approach", "Innovative Solutions", "Project Management"],
  },
  {
    id: 2,
    title: "02. Royal Hotel",
    image: "/img/project-2.jpg",
    heading: "Modern Architecture and Luxury Hospitality",
    description: "Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet. Aliqu diam amet diam et eos clita erat ipsum.",
    features: ["Luxury Interior", "Eco-friendly Design", "Smart Management"],
  },
  {
    id: 3,
    title: "03. Mexwel Building",
    image: "/img/project-3.jpg",
    heading: "High-Rise Engineering and Creative Design",
    description: "Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet. Tempor erat elitr rebum at clita diam dolor.",
    features: ["Urban Planning", "Structural Integrity", "Modern Aesthetics"],
  },
  {
    id: 4,
    title: "04. Shopping Complex",
    image: "/img/project-4.jpg",
    heading: "Commercial Spaces Designed for the Future",
    description: "Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet.",
    features: ["Space Optimization", "Customer Flow Design", "Retail Strategy"],
  },
];

const Projects = () => {
  const [activeId, setActiveId] = useState(1);
  const current = projectData.find((p) => p.id === activeId);

  return (
    <div className="container-xxl py-5">
      <div className="container">
        {/* Header Section */}
        <div className="text-center mx-auto mb-5 wow fadeInUp" style={{ maxWidth: "600px" }}>
          <h4 className="section-title text-uppercase">Our Projects</h4>
          <h1 className="display-5 mb-4 hero-title">Visit Our Latest Projects And Our Innovative Works</h1>
        </div>

        <div className="row g-4">
          {/* Tab Selection (Left Side) */}
          <div className="col-lg-4 wow fadeInUp">
            <div className="project-list">
              {projectData.map((project) => (
                <div
                  key={project.id}
                  className={`project-tab-item p-4 mb-3 ${activeId === project.id ? "active" : ""}`}
                  onClick={() => setActiveId(project.id)}
                >
                  <h4 className="m-0">{project.title}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Content (Right Side) */}
          <div className="col-lg-8 wow fadeInUp">
            <div className="row g-4 align-items-center">
              <div className="col-md-6">
                <div className="project-img-container">
                  <img src={current.image} alt={current.title} className="img-fluid w-100 project-main-img" />
                </div>
              </div>
              <div className="col-md-6">
                <h1 className="mb-3 hero-title fs-2">{current.heading}</h1>
                <p className="mb-4 text-muted">{current.description}</p>
                <div className="feature-list">
                  {current.features.map((feature, index) => (
                    <p key={index} className="mb-2">
                      <i className="fa fa-check text-primary me-3"></i>
                      {feature}
                    </p>
                  ))}
                </div>
                <a href="#" className="btn btn-project-primary py-3 px-5 mt-4">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
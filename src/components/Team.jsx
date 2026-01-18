import React from "react";
import "./Team.css";

const teamMembers = [
  { id: 1, name: "Architect Name", role: "Designation", image: "/img/team-1.jpg" },
  { id: 2, name: "Architect Name", role: "Designation", image: "/img/team-2.jpg" },
  { id: 3, name: "Architect Name", role: "Designation", image: "/img/team-3.jpg" },
  { id: 4, name: "Architect Name", role: "Designation", image: "/img/team-4.jpg" },
];

const Team = () => {
  return (
    <div className="container-xxl py-5">
      <div className="container">
        {/* Heading Section */}
        <div className="text-center mx-auto mb-5 wow fadeInUp" style={{ maxWidth: 600 }}>
          <h4 className="section-title text-uppercase">Team Members</h4>
          <h1 className="display-5 mb-4 hero-title">
            We Are Creative Architecture Team For Your Dream Home
          </h1>
        </div>

        {/* Team Grid */}
        <div className="row g-4">
          {teamMembers.map((member) => (
            <div key={member.id} className="col-lg-3 col-md-6 wow fadeInUp">
              <div className="team-item position-relative">
                <div className="team-img-wrapper position-relative overflow-hidden">
                  <img className="img-fluid w-100" src={member.image} alt={member.name} />
                  
                  {/* Hover Social Icons - Bottom Center */}
                  <div className="team-social-overlay">
                    <div className="d-flex align-items-center justify-content-center bg-white p-2">
                      <a className="btn btn-square mx-1" href="#"><i className="fab fa-facebook-f"></i></a>
                      <a className="btn btn-square mx-1" href="#"><i className="fab fa-twitter"></i></a>
                      <a className="btn btn-square mx-1" href="#"><i className="fab fa-instagram"></i></a>
                    </div>
                  </div>
                </div>

                <div className="bg-light text-center p-4">
                  <h3 className="mb-0 member-name">{member.name}</h3>
                  <small className="member-role">{member.role}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
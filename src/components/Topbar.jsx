import React from "react";

const Topbar = ({
  phone = "+91 9665022283",
  email = "surajugale336@gmail.com",
  termsLink = "#",
  privacyLink = "#",
  // Default social links icons image pramane
  socialLinks = [
    { icon: "fab fa-facebook-f", url: "#" },
    { icon: "fab fa-twitter", url: "#" },
    { icon: "fab fa-linkedin-in", url: "#" },
    { icon: "fab fa-instagram", url: "#" },
  ],
}) => {
  return (
    <div className="container-fluid bg-dark p-0">
      <div className="row gx-0 d-none d-lg-flex">
        
        {/* Left Section: Phone and Email */}
        <div className="col-lg-7 px-5 text-start">
          <div className="h-100 d-inline-flex align-items-center py-3 me-4">
            <small className="fa fa-phone-alt text-primary me-2"></small>
            <small className="text-white">{phone}</small>
          </div>
          <div className="h-100 d-inline-flex align-items-center py-3">
            <small className="far fa-envelope text-primary me-2"></small>
            <small className="text-white">{email}</small>
          </div>
        </div>

        {/* Right Section: Links and Social Icons */}
        <div className="col-lg-5 px-5 text-end">
          <div className="h-100 d-inline-flex align-items-center py-3 me-4">
            <a className="text-body-secondary small fw-normal me-3" href={termsLink}>
              Terms
            </a>
            <a className="text-body-secondary small fw-normal" href={privacyLink}>
              Privacy
            </a>
          </div>

          <div className="h-100 d-inline-flex align-items-center">
            {socialLinks.map((item, index) => (
              <a
                key={index}
                className="btn btn-sm-square btn-outline-secondary border-secondary text-primary rounded-0 me-1"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '35px', height: '35px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <small className={item.icon}></small>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Topbar;
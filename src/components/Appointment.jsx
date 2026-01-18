import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import "./Appointment.css";

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // इनपुट व्हॅलिडेशन (Real-time)
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "mobile") {
      // फक्त १० अंक आणि फक्त नंबरच अलाउड
      const onlyNums = value.replace(/[^0-9]/g, "");
      if (onlyNums.length <= 10) {
        setFormData({ ...formData, [name]: onlyNums });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // १. बेसिक मोबाईल व्हॅलिडेशन
    if (formData.mobile.length !== 10) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsSubmitting(true);
    const SHEETDB_URL = "https://sheetdb.io/api/v1/v56enxp1cp0pc";

    try {
      // २. Duplicate Data Check (मोबाईल नंबरने सर्च करणे)
      const checkResponse = await fetch(`${SHEETDB_URL}/search?mobile=${formData.mobile}`);
      const existingEntries = await checkResponse.json();

      if (existingEntries.length > 0) {
        toast.error("This mobile number is already registered for an appointment!");
        setIsSubmitting(false);
        return;
      }

      // ३. डेटा सेव्ह करणे
      const response = await fetch(SHEETDB_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: [formData] }),
      });

      if (response.ok) {
        toast.success("Success! Your appointment is booked.");
        // फॉर्म पूर्णपणे रिसेट करणे
        setFormData({
          name: "",
          email: "",
          mobile: "",
          service: "",
          date: "",
          time: "",
          message: "",
        });
      } else {
        toast.error("Error saving data. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Network error! Please check your internet.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container-xxl py-5">
      {/* Toast Notification Container */}
      <Toaster position="top-center" reverseOrder={false} />

      <div className="container">
        <div className="row g-5 align-items-center">
          {/* Left Side: Contact Info */}
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <h4 className="section-title text-uppercase">Appointment</h4>
            <h1 className="display-5 mb-4 hero-title">
              Start Your Dream Project Today
            </h1>
            <p className="mb-4 text-muted">
              Book a consultation with our expert architects and interior designers. 
              We ensure your data is safe and no double entries are accepted.
            </p>

            <div className="row g-4">
              {/* Call Box */}
              <div className="col-12">
                <div className="d-flex align-items-center">
                  <div className="bg-light d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                    <i className="fa fa-phone-alt" style={{ color: '#b78d65' }}></i>
                  </div>
                  <div className="ms-3">
                    <p className="mb-1 text-muted">Call Us Now</p>
                    <h5 className="mb-0">+91 9665022283</h5>
                  </div>
                </div>
              </div>

              {/* Email Box */}
              <div className="col-12">
                <div className="d-flex align-items-center">
                  <div className="bg-light d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                    <i className="fa fa-envelope-open" style={{ color: '#b78d65' }}></i>
                  </div>
                  <div className="ms-3">
                    <p className="mb-1 text-muted">Mail Us Now</p>
                    <h5 className="mb-0">surajugale336@gmail.com</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Appointment Form */}
          <div className="col-lg-6">
            <div className="bg-white p-4 shadow-sm border-top border-5 border-primary">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-control" placeholder="Full Name" required />
                  </div>
                  <div className="col-md-6">
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" placeholder="Email Address" required />
                  </div>
                  <div className="col-md-6">
                    <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} className="form-control" placeholder="10 Digit Mobile No" required />
                  </div>
                  <div className="col-md-6">
                    <select name="service" value={formData.service} onChange={handleChange} className="form-select" required>
                      <option value="">Select Service</option>
                      <option value="Architecture">Architecture</option>
                      <option value="Interior Design">Interior Design</option>
                      <option value="Consultation">Consultation</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <input type="date" name="date" value={formData.date} onChange={handleChange} className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <input type="time" name="time" value={formData.time} onChange={handleChange} className="form-control" required />
                  </div>
                  <div className="col-12">
                    <textarea name="message" value={formData.message} onChange={handleChange} className="form-control" rows="3" placeholder="Special Requirements (Optional)"></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" disabled={isSubmitting} className="btn w-100 py-3 text-white" style={{ backgroundColor: '#b78d65', fontWeight: '600' }}>
                      {isSubmitting ? (
                        <span><i className="fa fa-spinner fa-spin me-2"></i>Processing...</span>
                      ) : "Confirm Appointment"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
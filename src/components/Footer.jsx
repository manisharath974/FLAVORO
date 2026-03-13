import React from "react";

import { FaEnvelope, FaPhone, FaUser} from "react-icons/fa";

function Footer() {

  return (
    <footer className="footer">

      <h2>Contact Us</h2>

      <div className="contact-item">
        <FaEnvelope className="icon" />
        <p className="label">Email</p>
        <p>barsapriyadarsani0@gmail.com</p>
      </div>

      <div className="contact-item">
        <FaPhone className="icon" />
        <p className="label">Mobile</p>
        <p>7735997715</p>
      </div>

      <div className="contact-item">
        <FaUser className="icon" />
        <p className="label">Project By</p>
        <p>Barsa Priyadarsani Sahoo & Manisha Rath</p>
      </div>

      <p className="copyright">
        © 2026 taste the all foods.
      </p>

  

    </footer>
  );
}

export default Footer;
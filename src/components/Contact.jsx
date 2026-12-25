import React from "react";
import { motion } from "framer-motion";

function Contact() {
  // Change these to your real details
  const phone = "+917696243534";
  const email = "yashve7696@gmail.com";
  const location = "YASH DRIVING SCHOOL, Begoana Rd, Ludhiana, Punjab";

  // Change this to your exact address/location
  const mapLocation = "https://www.google.com/maps/embed?pb=!4v1787394622384!6m8!1m7!1sFvtrLaDDl2fSr0NSfqFG2w!2m2!1d30.84744794350062!2d75.87101835801083!3f249.69!4f-5.790000000000006!5f0.4000000000000002";

  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        {/* Section Heading */}

        <div className="section-heading">

          <p>GET IN TOUCH</p>

          <h2>
            Let's Work <span>Together</span>
          </h2>

          <p className="section-description">
            Have a project in mind or want to work together?
            Send me a message and let's discuss your idea.
          </p>

        </div>


        {/* Contact Content */}

        <div className="contact-content">

          {/* Contact Information */}

          <div className="contact-info">

            {/* Email */}

            <motion.a
              href={`mailto:${email}`}
              className="contact-item contact-link"
              whileHover={{ x: 6 }}
            >

              <div className="contact-icon">
                ✉
              </div>

              <div>
                <h3>Email</h3>
                <p>{email}</p>
              </div>

            </motion.a>


            {/* Phone */}

            <motion.a
              href={`tel:${phone}`}
              className="contact-item contact-link"
              whileHover={{ x: 6 }}
            >

              <div className="contact-icon">
                📱
              </div>

              <div>
                <h3>Phone</h3>
                <p>{phone}</p>
              </div>

            </motion.a>


            {/* Location */}

            <motion.a
              href={`https://maps.app.goo.gl/t2KX8Y8pMhytm7eg9`}  
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item contact-link"
              whileHover={{ x: 6 }}
            >

              <div className="contact-icon">
                📍
              </div>

              <div>
                <h3>Location</h3>
                <p>{location}</p>
              </div>

            </motion.a>

          </div>


          {/* Contact Form */}

          <form className="contact-form">

            <div className="form-row">

              <input
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                required
              />

            </div>


            <input
              type="text"
              placeholder="Subject"
              required
            />


            <textarea
              rows="6"
              placeholder="Your Message"
              required
            ></textarea>


            <button type="submit">
              Send Message →
            </button>

          </form>

        </div>


        {/* Google Map */}

        <div className="contact-map">

          <div className="map-heading">

            <p>FIND ME</p>

            <h3>
              My <span>Location</span>
            </h3>

          </div>

          <div className="map-container">

            <iframe
              title="Yash Verma Location"
              src={`https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1143.0894657096992!2d75.87145674875347!3d30.847581060752557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1787401807632!5m2!1sen!2sin
              )}&output=embed`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
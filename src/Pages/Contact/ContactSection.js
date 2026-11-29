
import React, { useState } from "react";
import { FaLinkedin } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import "./index.css";

export const ContactSection = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState({
    message: "",
    success: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setResult({ message: "", success: false });

    const formData = new FormData(e.target);

    formData.append(
      "access_key",
      process.env.REACT_APP_WEB3FORMS_ACCESS_KEY
    );

    formData.append(
      "subject",
      "New Contact Message from Portfolio"
    );

    formData.append("from_name", "Portfolio Contact Form");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setResult({
          message: "Message sent successfully! I'll get back to you soon.",
          success: true,
        });

        e.target.reset();
      } else {
        setResult({
          message: data.message || "Failed to send message. Please try again.",
          success: false,
        });
      }
    } catch (error) {
      console.error("Contact form error:", error);

      setResult({
        message: "Something went wrong. Please try again later.",
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contactSection">
      <div className="container">
        <div className="contactGrid">

          <div className="contactLeft">
            <div className="contactLeft-Title">
              Let's start a conversation
            </div>

            <div className="contactLeft-Desc">
              Got a project in mind, need help with development, or just want to
              network? I'd love to hear from you. Let's connect and create
              something impactful together.
            </div>

            <div className="emailBlock">
              <div>
                <span className="me-1">
                  <MdOutlineMail />
                </span>
                Email :
              </div>
              <div>gundetigayathri0502@gmail.com</div>
            </div>

            <div className="emailBlock">
              <div>
                <span className="me-1">
                  <IoLocationOutline />
                </span>
                Address :
              </div>
              <div>Hyderabad, Telangana</div>
            </div>

            <div className="emailBlock">
              <div>Follow Me :</div>
              <div>
                <span className="followLinks">
                  <a
                    href="https://www.linkedin.com/in/gayathri-gundeti-9010b3224/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin />
                  </a>
                </span>

                <span className="followLinks">
                  <a
                    href="https://github.com/Gayathri-Gundeti"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IoLogoGithub />
                  </a>
                </span>
              </div>
            </div>
          </div>

          <div className="contactRight">
            <form onSubmit={handleSubmit}>

              {/* Spam Protection */}
              <input
                type="checkbox"
                name="botcheck"
                style={{ display: "none" }}
                tabIndex="-1"
              />

              <div className="formGrid">
                <div className="formInput">
                  <label>Name</label>
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter Name"
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                <div className="formInput">
                  <label>Email</label>
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter Email"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="formInput">
                  <label>Mobile Number</label>
                  <div>
                    <input
                      type="tel"
                      name="mobile_number"
                      placeholder="Enter Mobile Number"
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="formInput">
                  <label>Your Message</label>
                  <div>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Enter Message"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="btnSubmit">
                <button type="submit" disabled={loading}>
                  {loading ? "Sending..." : "Submit"}
                </button>
              </div>

              {result.message && (
                <p
                  className={`form-response ${
                    result.success ? "success" : "error"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {result.message}
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

import React from "react";
import "./Footer.css";
import { FaLinkedin } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";

export const Footer = () => {
  return (
    <div className="footerContainer">
      <div className="container">
        <div className="footerGrid">
          <div>
            <div className="navLogo">Gayathri</div>
            <div className="footerDesc">
              I build responsive and user-friendly web applications with React,
              clean code, and modern full-stack technologies.
            </div>
          </div>
          <div className="footerCard">
            <div>Navigation</div>
            <div className="footerLinks">
              <a href="/">Home</a>
            </div>
            <div className="footerLinks">
              <a href="/about">About</a>
            </div>
            <div className="footerLinks">
              <a href="/services">Services</a>
            </div>
            <div className="footerLinks">
              <a href="/projects">Projects</a>
            </div>
            <div className="footerLinks">
              <a href="/contact">Contact</a>
            </div>
          </div>
          <div className="footerCard">
            <div>Contact</div>
            <div className="footerMail">gundetigayathri0502@gmail.com</div>
          </div>
          <div className="footerCard">
            <div>Follow Me</div>
            <div className="footer-icons">
              <div className="followIconFooter">
                <a
                  href="https://www.linkedin.com/in/gayathri-gundeti-9010b3224/"
                  target="_blank"
                >
                  <FaLinkedin />
                </a>
              </div>
              <div className="followIconFooter">
                <a href="https://github.com/Gayathri-Gundeti" target="_blank">
                  <IoLogoGithub />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="copyContainer">
          Copyright © 2026 Gayathri. All rights reserved.
        </div>
      </div>
    </div>
  );
};

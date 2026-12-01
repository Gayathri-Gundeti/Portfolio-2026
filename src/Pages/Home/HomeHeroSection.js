import React from "react";
import { useEffect } from "react";
import "./index.css";
import { BsDownload } from "react-icons/bs";
import { LuDownload } from "react-icons/lu";
import { BsArrowUpRight } from "react-icons/bs";
// import video from "../../assets/images/homeHero.mp4"
import heroImg from "../../assets/images/homeGirl.png";
import { FaCloudDownloadAlt } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";

export const HomeHeroSection = () => {
  const navigate = useNavigate();
  useEffect(() => {
    AOS.init({
      duration: 2000,
      easing: "ease-in-out", //easing for smoother effect
      once: false, // animation will happen every time you scroll into view
    });
  }, []);

  return (
    <div className="homeHeroContainer">
      <div className="container">
        <div className="homeHeroGrid">
          <div className="homeHeroLeft">
            <div className="textHello">Hello</div>
            <div className="nameText" data-aos="fade-up">
              <span>I'm</span> <span>Gayathri Gundeti</span>
            </div>
            <div className="textRole" data-aos="fade-left">
              Frontend Developer | MERN Stack Developer | Full Stack Developer
            </div>
            <div className="textSkills">
              React | JavaScript | Node.js | Express.js | MongoDB | MySQL
            </div>
            <div className="textDesc">
              I build responsive and scalable web applications using React.js
              and modern web technologies, with hands-on experience in Node.js,
              Express.js, MongoDB and MySQL.
            </div>
            <div className="homeHeroBtn">
              <div className="homeBtnDownload">
                <button>
                  <a href="/Gayathri-G.pdf" download>
                    Download Resume
                    <span className="ps-2 d-none d-sm-inline">
                      <FaCloudDownloadAlt />
                    </span>
                  </a>
                </button>
              </div>
              <div className="homeBtnView">
                <button onClick={()=>navigate("/projects")}>
                  View Projects
                  <span className="ms-2 d-none d-sm-inline">
                    <BsArrowUpRight />
                  </span>
                </button>
              </div>
            </div>
          </div>
          <div className="homeHeroRight">
            <img src={heroImg} data-aos="zoom-in" />
          </div>
        </div>
      </div>
    </div>
  );
};

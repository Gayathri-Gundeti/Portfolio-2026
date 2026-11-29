import React, { useState, useEffect } from "react";
import "./index.css";
import { FaLinkedin } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";
import { FaReact } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import { FaHtml5 } from "react-icons/fa6";
import { FaCss3Alt } from "react-icons/fa";
import { FaBootstrap } from "react-icons/fa";
import { BiLogoRedux } from "react-icons/bi";
import { SiMui } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FaGithub } from "react-icons/fa6";
import { FaCloudDownloadAlt } from "react-icons/fa";
import { FaNode } from "react-icons/fa6";
import { SiExpress } from "react-icons/si";
import { BiLogoMongodb } from "react-icons/bi";
import { GrMysql } from "react-icons/gr";
import { SiPostman } from "react-icons/si";
import AOS from "aos";
import "aos/dist/aos.css";

export const AboutSection = () => {
  const [content, setContent] = useState(handleExperince());
  const [activeTab, setActiveTab] = useState("experience");
  useEffect(() => {
    AOS.init({
      duration: 2000,
      easing: "ease-in-out", //easing for smoother effect
      once: false, // animation will happen every time you scroll into view
    });
  }, []);
  function handleExperince() {
    return (
      <div className="experienceGrid">
        <div className="experienceCard">
          <div>Frontend Developer</div>
          <div>Lagran Software Solutions</div>
          <div>Full Time</div>
          <div>Dec 2024-Present</div>
        </div>
        {/* <div className="experienceCard">
          <div>Frontend Developer</div>
          <div>Lagran Software Solutions</div>
          <div>Internship</div>
          <div>Dec 2024-Mar 2025</div>
        </div> */}
        {/* <div className="experienceCard">
          <div>UI Mentor</div>
          <div>Naresh I Technologies</div>
          <div>Part Time</div>
          <div>Oct 2024-Nav 2024</div>
        </div> */}
        <div className="experienceCard">
          <div>MERN Stack Development Training</div>
          <div>Naresh I Technologies</div>
          <div>Trainee</div>
          <div>Feb 2024-Jul 2024</div>
        </div>
      </div>
    );
  }
  function handleEducation() {
    return (
      <div className="educationGrid">
        <div className="experienceCard">
          <div>M.Sc in Mathematics</div>
          <div>Vivekavardhani PG College, Kakatiya University</div>
          <div>Percentage : 78%</div>
          <div>2020-2022</div>
        </div>
        <div className="experienceCard">
          <div>B.Sc in Computer Science</div>
          <div>Vivekavardhani Degree College, Kakatiya University</div>
          <div>Percentage : 85%</div>
          <div>2018-2020</div>
        </div>
        <div className="experienceCard">
          <div>Intermediate (MEC)</div>
          <div>Singareni Women's College</div>
          <div>Percentage : 91%</div>
          <div>2015-2018</div>
        </div>
        <div className="experienceCard">
          <div>SSC</div>
          <div>S.R.G.H School</div>
          <div>Percentage : 80%</div>
          <div>2014-2015</div>
        </div>
      </div>
    );
  }
  function handleSkills() {
    return (
      <div className="skillsGrid">
        <div className="skillsCard">
          <div>Frontend </div>
          <ul className="skillsList">
            <li>
              <span>
                <FaReact />
              </span>
              React
            </li>
            <li>
              <span>
                <SiJavascript />
              </span>
              JavaScript
            </li>
            <li>
              <span>
                <FaHtml5 />
              </span>
              HTML
            </li>
            <li>
              <span>
                <FaCss3Alt />
              </span>
              CSS3
            </li>
            <li>
              <span>
                <FaBootstrap />
              </span>
              Bootstrap
            </li>
            <li>
              <span>
                <SiMui />
              </span>
              Material UI
            </li>
            <li>
              <span>
                <BiLogoRedux />
              </span>
              Redux
            </li>
          </ul>
        </div>
         <div className="skillsCard">
          <div>Backend</div>
          <ul className="skillsList">
            <li>
              <span>
                <FaNode />
              </span>
             Node.js
            </li>
            <li>
              <span>
                <SiExpress />
              </span>
              Express.js
            </li>
            <li>
              <span>
                <BiLogoMongodb />
              </span>
             MongoDB
            </li>
            <li>
              <span>
               <GrMysql />
              </span>
             MySQL
            </li>
          </ul>
        </div>
        <div className="skillsCard">
          <div>Tools </div>
          <ul className="skillsList">
            <li>
              <span>
                <FaGithub />
              </span>
              Git & GitHub
            </li>
            <li>
              <span>
                <VscVscode />
              </span>
              VS Code
            </li>
               <li>
              <span>
                <SiPostman />
              </span>
             Postman
            </li>
               <li>
              <span>
                <BiLogoMongodb />
              </span>
              Mongodb Compass
            </li>
               <li>
              <span>
                 <GrMysql />
              </span>
            My SQL Workbench
            </li>
          </ul>
        </div>
      </div>
    );
  }
  return (
    <div className="aboutSectionContainer">
      <div className="myservicesText">
        <span style={{ color: "#f4c83a", paddingRight: "8px" }}>___</span>
        About Me
      </div>
      <div className="serviceTitle" data-aos="fade-up" data-aos-duration="1000">
        From Frontend to Full Stack
      </div>
      <div className="aboutSectionBG">
        <div className="container">
          <div className="aboutSectionGrid">
            <div className="aboutSectionLeft">
              {/* <div className="aboutmeText">
              <span style={{ color: "#f4c83a", paddingRight: "8px" }}>___</span>
              About Me
            </div> */}
              <div className="aboutmeTitle" data-aos="fade-up" data-aos-duration="1000">
                Who is <span style={{ color: "#f4c83a" }}>Gayathri ?</span>
              </div>
              <div className="aboutmeDesc">
                I'm a frontend developer with <b>2 years</b> of professional experience
                building responsive and user-focused web applications using {""}
                <b>React.js, JavaScript, HTML and CSS.</b> I have worked on production
                applications involving dashboards, admin panels, real-time
                communication and third-party integrations. Alongside my
                professional frontend experience, I have hands-on experience
                with <b>Node.js, Express.js, MongoDB and MySQL</b> through full-stack
                projects. I'm now focused on growing as a MERN Stack Developer
                and building complete, scalable web applications from frontend
                to backend.
              </div>
              <div className="aboutBtnDownload">
                <button>
                  <a href="/Gayathri-G.pdf" download>
                    Download Resume
                    <span className="ps-2">
                      <FaCloudDownloadAlt />
                    </span>
                  </a>
                </button>
              </div>
              <div className="followContainer">
                <div className="aboutmeText">
                  <span style={{ color: "#f4c83a", paddingRight: "8px" }}>
                    ___
                  </span>
                  Follow Me
                </div>
                <div className="followIcon">
                  <a href="https://www.linkedin.com/in/gayathri-gundeti-9010b3224/" target="_blank">
                    <FaLinkedin />
                  </a>
                </div>
                <div className="followIcon">
                  <a href="https://github.com/Gayathri-Gundeti" target="_blank">
                    <IoLogoGithub />
                  </a>
                </div>
              </div>
            </div>
            <div className="aboutSectionRight">
              <div className="aboutMenu">
                <div>
                  <button
                    onClick={() => {
                      setContent(handleExperince());
                      setActiveTab("experience");
                    }}
                    className={
                      activeTab === "experience"
                        ? "tabItem activeTab"
                        : "tabItem"
                    }
                  >
                    Experience
                  </button>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setContent(handleEducation());
                      setActiveTab("education");
                    }}
                    className={
                      activeTab === "education"
                        ? "tabItem activeTab"
                        : "tabItem"
                    }
                  >
                    Education
                  </button>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setContent(handleSkills());
                      setActiveTab("skills");
                    }}
                    className={
                      activeTab === "skills" ? "tabItem activeTab" : "tabItem"
                    }
                  >
                    Skills
                  </button>
                </div>
              </div>
              <div>{content}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

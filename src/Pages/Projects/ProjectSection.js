import React from "react";
import { useEffect } from "react";
import "./index.css";
import "../Services/index.css";
import projectImg from "../../assets/images/projectImg.jpg";
import ListenauraImg from "../../assets/images/Listenaura.png";
import GomakImg from "../../assets/images/Gomak.png";
import Chatzone from "../../assets/images/chatzone-cover.png";
import Tours from "../../assets/images/tours-cover.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";

export const ProjectSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 2000,
      easing: "ease-in-out", //easing for smoother effect
      once: false, // animation will happen every time you scroll into view
    });
  }, []);

  const professional = [
    {
      id: 1,
      title: "Listenaura",
      category: "Professional",
      subtitle: "Emotional Support Platform",
      description:
        "A multi-role platform connecting users with certified listeners through chat, voice and scheduled or immediate sessions.",
      image: ListenauraImg,
      technologies: ["React.js", "WebSockets", "Razor Pay", "Firebase"],
      github: null,
      live: null,
    },

    {
      id: 2,
      title: "Gomak Admin Panel",
      category: "Professional",
      subtitle: "Medicine Distribution Admin Platform",
      description:
        "An administration platform for managing wholesalers, retailers, riders, medicines, transactions, deliveries and platform settings.",
      image:GomakImg,
      technologies: ["React.js", "REST APIs", "Bootstrap"],
      github: null,
      live: null,
    },
  ];
  const personal = [
    {
      id: 1,
      title: "Chat Zone",
      category: "Personal",
      subtitle: "Real-Time Chat Application",
      description:
        "A MERN stack chat application supporting private and group conversations with real-time messaging and authentication.",
      image: Chatzone,
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.io",
        "JWT",
      ],
      github_fe: "https://github.com/Gayathri-Gundeti/chat-zone-FE.git",
      github_be:"https://github.com/Gayathri-Gundeti/chat-zone-BE-mongodb-.git",
      live: "https://chat-zone-web.netlify.app/",
    },

    {
      id: 2,
      title: "Tours & Travel",
      category: "Personal",
      subtitle: "Travel & Booking Platform",
      description:
        "A full-stack travel application with authentication, destination browsing, bookings, favorites, booking history and ratings.",
      image: Tours,
      technologies: ["React.js", "Node.js", "Express.js", "MySQL", "JWT"],
       github_fe: "https://github.com/Gayathri-Gundeti/tours-and-travel-FE.git",
      github_be:"https://github.com/Gayathri-Gundeti/tours-and-travel-BE-mysql-.git",
      live: null,
    },
  ];

  return (
    <div className="projectSectionContainer">
      <div className="container">
        <div className="myservicesText">
          <span style={{ color: "#f4c83a", paddingRight: "8px" }}>___</span>
          My Projects
        </div>
        <div className="serviceTitle" data-aos="fade-up" data-aos-duration="1000">
          Explore some of the projects I've worked on
        </div>
        <div className="dynTitle">Professional Projects :</div>
        <div className="projects-grid" data-aos="fade-up" data-aos-duration="1000">
          {professional.map((project) => (
            <div className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-content">
                <span className="project-category">{project.category}</span>

                <h3>{project.title}</h3>

                <h5>{project.subtitle}</h5>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn"
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="dynTitle mt-3">Personal Projects :</div>
        <div className="projects-grid">
          {personal.map((project) => (
            <div className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-content">
                <span className="project-category">{project.category}</span>

                <h3>{project.title}</h3>

                <h5>{project.subtitle}</h5>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github_fe && (
                    <a
                      href={project.github_fe}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn"
                    >
                      <FaGithub />
                      GitHub FE
                    </a>
                  )}
                     {project.github_be && (
                    <a
                      href={project.github_be}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn"
                    >
                      <FaGithub />
                      GitHub BE
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

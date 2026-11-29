import React from "react";
import { useEffect } from "react";
import { MdMobileFriendly } from "react-icons/md";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { FaReact } from "react-icons/fa";
import { FaLaptopCode } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

export const HomeServices = () => {
  useEffect(() => {
    AOS.init({
      duration: 2000,
      easing: "ease-in-out", //easing for smoother effect
      once: false, // animation will happen every time you scroll into view
    });
  }, []);
  const services = [
    {
      icon: <FaReact />,
      title: "React Development",
      desc: "Building reusable, responsive and interactive web interfaces using React.js and modern frontend technologies.",
    },
    {
      icon: <MdMobileFriendly />,
      title: "Responsive Web Design",
      desc: "Creating mobile-friendly layouts that deliver a consistent and engaging experience across all screen sizes.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Full Stack Development",
      desc: "Developing complete web applications using React.js, Node.js, Express.js, MongoDB and MySQL.",
    },
  ];
  return (
    <div className="serviceSectionContainer">
      <div className="container">
        <div className="myservicesText">
          <span style={{ color: "#f4c83a", paddingRight: "8px" }}>___</span>
          My Services
        </div>
        <div className="serviceTitle" data-aos="fade-up" data-aos-duration="1000">
          Transforming Ideas into Reality
        </div>
        <div>
          <Link to="/services" className="viewMoreText">
            View More
            <span className="ps-2">
              <FaArrowRightLong />
            </span>
          </Link>
        </div>
        {/* service cards  */}
        <div className="seriviceGrid" data-aos="fade-up" data-aos-duration="1000">
          {services.map((ser, index) => (
            <div className="serviceCard" key={index}>
              <div>
                <div className="serviceCardIcon">{ser.icon}</div>
              </div>
              <div>{ser.title}</div>
              <div>{ser.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

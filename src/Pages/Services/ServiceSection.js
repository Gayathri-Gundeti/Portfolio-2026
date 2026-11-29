import React from "react";
import { useEffect } from "react";
import { MdMobileFriendly } from "react-icons/md";
import { FaReact } from "react-icons/fa";
import { FaLaptopCode } from "react-icons/fa";
import { GrConnect } from "react-icons/gr";
import { IoChatbubblesOutline } from "react-icons/io5";
import { SiGitconnected } from "react-icons/si";
import AOS from 'aos';
import 'aos/dist/aos.css';

export const ServiceSection = () => {
     useEffect(() => {
      AOS.init({
        duration: 2000,
         easing: 'ease-in-out',  //easing for smoother effect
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
     {
      icon: <SiGitconnected />,
      title: "REST API Integration",
      desc: "Connecting web applications with REST APIs to handle data, authentication and seamless frontend-backend communication.",
    },
     {
      icon:<IoChatbubblesOutline />,
      title: "Real-Time Applications",
      desc: "Building real-time communication features using WebSockets and Socket.io for dynamic and interactive experiences.",
    },
     {
      icon: <GrConnect />,
      title: "Third-Party Integrations",
      desc: "Integrating services such as Razorpay, Firebase, LiveKit SDK and Cloudinary into web applications.",
    },
  ];
  return (
    <div className="serviceSectionContainer">
      <div className="container">
        <div className="myservicesText">
          <span style={{ color: "#f4c83a", paddingRight: "8px" }}>___</span>
          My Services
        </div>
        <div className="serviceTitle" data-aos="fade-up" data-aos-duration="1000">Transforming Ideas into Reality</div>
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

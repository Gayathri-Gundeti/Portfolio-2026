import React, { useEffect } from "react";
import { useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Offcanvas from "react-bootstrap/Offcanvas";

import { Link, useLocation } from "react-router-dom";

import { IoLogOutOutline } from "react-icons/io5";
import "./Header.css";

export const Header = () => {
   const location = useLocation();
  const pathName = location.pathname;
  // Add state to control offcanvas visibility
  const [show, setShow] = useState(false);
  const [activeMenu, setActiveMenu] = useState(pathName || "/");
  useEffect(() => {
    setActiveMenu(pathName);
  }, [pathName]);
  // Handlers for closing and toggling the sidebar
  const handleClose = () => setShow(false);
  const handleToggle = () => setShow(!show);
  return (
    <Navbar expand="lg" className="headerContainer " sticky="top">
      <Container className="navContainer">
        {/* Update the toggle to use your custom handler */}
        <Navbar.Toggle
          aria-controls={`offcanvasNavbar-expand-lg`}
          onClick={handleToggle}
        />
        <Navbar.Brand href="/" className="navLogo">
          Gayathri
        </Navbar.Brand>
        <Navbar.Offcanvas
          id={`offcanvasNavbar-expand-lg`}
          aria-labelledby={`offcanvasNavbarLabel-expand-lg`}
          placement="start"
          show={show}
          onHide={handleClose}
          className="customOffcanvasBelowHeader"
        >
          <Offcanvas.Header closeButton >
           
            <div className="offcanvasHeader">
              {/* <div><a href="/profile"><img src={profileImg}/></a></div> */}
            </div>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav className="justify-content-center flex-grow-1 pe-3">
              {/* Add onClick to close sidebar when links are clicked */}
              <Nav.Link
                href="/"
                className={activeMenu === "/" ? "activeMenu" : "nav-link"}
              >
              <span>Home</span>
              </Nav.Link>
              <Nav.Link
                href="/about"
                className={activeMenu === "/about" ? "activeMenu" : "nav-link"}
              >
              <span>  About Me</span>
              </Nav.Link>
              <Nav.Link
                href="/services"
                className={
                  activeMenu === "/services" ? "activeMenu" : "nav-link"
                }
              >
             <span>  Services</span>
              </Nav.Link>

              <Nav.Link
                href="/projects"
                className={
                  activeMenu === "/projects" ? "activeMenu" : "nav-link"
                }
              >
                <span>Projects</span>
              </Nav.Link>
              
               <Nav.Link
                href="/contact"
                className={
                  activeMenu === "/contact" ? "activeMenu" : "nav-link"
                }
              >
                <span>Contact Me</span>
              </Nav.Link>
            </Nav>
            {/* <Nav >
            <Link to="/contact"><div className="headerBtnContact"><button>Contact Me</button></div></Link>
            </Nav> */}
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}

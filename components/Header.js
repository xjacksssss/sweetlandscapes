'use client';

import { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

/**
 * Header Component with sticky navigation
 * Includes mobile-responsive menu and smooth scroll behavior
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setExpanded(false);
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      expanded={expanded}
      onToggle={setExpanded}
      className={`${scrolled ? 'bg-white shadow-sm' : 'bg-transparent'} transition-all`}
      style={{ transition: 'all 0.3s ease' }}
    >
      <Container>
        <Navbar.Brand 
          href="#home" 
          className="fw-bold text-primary-custom"
          style={{ fontSize: '1.5rem' }}
          onClick={handleNavClick}
        >
          Sweetlandscapes
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              href="#home" 
              className="mx-2 fw-medium"
              onClick={handleNavClick}
            >
              Home
            </Nav.Link>
            <Nav.Link 
              href="#services" 
              className="mx-2 fw-medium"
              onClick={handleNavClick}
            >
              Services
            </Nav.Link>
            <Nav.Link 
              href="#about" 
              className="mx-2 fw-medium"
              onClick={handleNavClick}
            >
              About
            </Nav.Link>
            <Nav.Link 
              href="#testimonials" 
              className="mx-2 fw-medium"
              onClick={handleNavClick}
            >
              Testimonials
            </Nav.Link>
            <Nav.Link 
              href="#contact" 
              className="mx-2 fw-medium"
              onClick={handleNavClick}
            >
              Contact
            </Nav.Link>
            <Nav.Link 
              href="tel:07788283455" 
              className="btn btn-primary text-white ms-lg-3 mt-2 mt-lg-0"
              onClick={handleNavClick}
            >
              Call Us Today
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
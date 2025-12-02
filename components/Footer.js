'use client';

import { Container, Row, Col } from 'react-bootstrap';

/**
 * Footer Component with company info, links, and attribution
 * Multi-column layout with social media and copyright
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white py-5">
      <Container>
        <Row className="g-4">
          <Col md={4}>
            <h3 className="h5 mb-3">Sweetlandscapes</h3>
            <p className="text-white-50 mb-3">
              Expert garden design and landscaping services for homeowners in the South East. Transforming outdoor spaces since 2008.
            </p>
            <div className="d-flex gap-2">
              <a
                href="https://www.facebook.com/101357415410859"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-sm rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: '40px', height: '40px' }}
                aria-label="Visit our Facebook page"
              >
                f
              </a>
            </div>
          </Col>

          <Col md={4}>
            <h4 className="h6 mb-3">Quick Links</h4>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#home" className="text-white-50 text-decoration-none hover-underline">
                  Home
                </a>
              </li>
              <li className="mb-2">
                <a href="#services" className="text-white-50 text-decoration-none hover-underline">
                  Services
                </a>
              </li>
              <li className="mb-2">
                <a href="#about" className="text-white-50 text-decoration-none hover-underline">
                  About Us
                </a>
              </li>
              <li className="mb-2">
                <a href="#testimonials" className="text-white-50 text-decoration-none hover-underline">
                  Testimonials
                </a>
              </li>
              <li className="mb-2">
                <a href="#contact" className="text-white-50 text-decoration-none hover-underline">
                  Contact
                </a>
              </li>
            </ul>
          </Col>

          <Col md={4}>
            <h4 className="h6 mb-3">Contact Info</h4>
            <ul className="list-unstyled text-white-50">
              <li className="mb-2">
                <a href="tel:07788283455" className="text-white-50 text-decoration-none hover-underline">
                  📞 077 8828 3455
                </a>
              </li>
              <li className="mb-2">
                <a href="mailto:info@sweetlandscape.co.uk" className="text-white-50 text-decoration-none hover-underline">
                  ✉️ info@sweetlandscape.co.uk
                </a>
              </li>
              <li className="mb-2">
                🕐 Mon-Fri: 8:00 AM - 6:00 PM
              </li>
              <li className="mb-2">
                🕐 Sat: 9:00 AM - 4:00 PM
              </li>
            </ul>
          </Col>
        </Row>

        <hr className="my-4 bg-white-50" />

        <Row>
          <Col className="text-center text-white-50">
            <p className="mb-0">
              &copy; {currentYear} Sweetlandscapes. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
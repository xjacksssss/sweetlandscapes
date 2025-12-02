'use client';

import { Container, Row, Col, Card } from 'react-bootstrap';
import ContactForm from './ContactForm';

/**
 * Contact Section with form and contact information
 * Includes phone, email, and social media links
 */
export default function ContactSection() {
  return (
    <section id="contact" className="py-5">
      <Container>
        <Row className="mb-5">
          <Col lg={8} className="mx-auto text-center">
            <h2 className="display-4 fw-bold mb-3">Get In Touch</h2>
            <p className="lead text-secondary">
              Ready to transform your outdoor space? Contact us today for a free consultation and quote
            </p>
          </Col>
        </Row>

        <Row className="g-4">
          <Col lg={6}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body className="p-4">
                <h3 className="h4 mb-4">Send Us a Message</h3>
                <ContactForm />
              </Card.Body>
            </Card>
          </Col>

          <Col lg={6}>
            <Card className="border-0 shadow-sm h-100 bg-primary-custom text-white">
              <Card.Body className="p-4 d-flex flex-column">
                <h3 className="h4 mb-4">Contact Information</h3>
                
                <div className="mb-4">
                  <div className="d-flex align-items-start mb-3">
                    <div className="flex-shrink-0 me-3">
                      <div 
                        className="bg-white text-primary-custom rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: '40px', height: '40px' }}
                      >
                        <span className="fs-5">📞</span>
                      </div>
                    </div>
                    <div>
                      <div className="fw-semibold mb-1">Phone</div>
                      <a 
                        href="tel:07788283455" 
                        className="text-white text-decoration-none hover-underline"
                      >
                        077 8828 3455
                      </a>
                    </div>
                  </div>

                  <div className="d-flex align-items-start mb-3">
                    <div className="flex-shrink-0 me-3">
                      <div 
                        className="bg-white text-primary-custom rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: '40px', height: '40px' }}
                      >
                        <span className="fs-5">✉️</span>
                      </div>
                    </div>
                    <div>
                      <div className="fw-semibold mb-1">Email</div>
                      <a 
                        href="mailto:info@sweetlandscape.co.uk" 
                        className="text-white text-decoration-none hover-underline"
                      >
                        info@sweetlandscape.co.uk
                      </a>
                    </div>
                  </div>

                  <div className="d-flex align-items-start">
                    <div className="flex-shrink-0 me-3">
                      <div 
                        className="bg-white text-primary-custom rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: '40px', height: '40px' }}
                      >
                        <span className="fs-5">🕐</span>
                      </div>
                    </div>
                    <div>
                      <div className="fw-semibold mb-1">Business Hours</div>
                      <div>Mon-Fri: 8:00 AM - 6:00 PM</div>
                      <div>Sat: 9:00 AM - 4:00 PM</div>
                      <div>Sun: Closed</div>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-4">
                  <h4 className="h5 mb-3">Follow Us</h4>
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
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
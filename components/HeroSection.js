'use client';

import Image from 'next/image';
import { Container, Row, Col, Button } from 'react-bootstrap';

/**
 * Hero Section with diagonal split design
 * Features compelling headline, subheadline, and CTAs
 */
export default function HeroSection() {
  return (
    <section id="home" className="diagonal-split position-relative min-vh-100 d-flex align-items-center">
      {/* Background Image */}
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{ zIndex: 0 }}>
        <Image
          src="https://images.unsplash.com/photo-1758524053970-9c78f1c2680c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwxfHxHYXJkZW4lMjBEZXNpZ24lMjBwcm9mZXNzaW9uYWwlMjB3b3JrfGVufDB8MHx8fDE3NjQ2ODMwODB8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Professional Garden Design by Sweetlandscapes"
          fill
          style={{ objectFit: 'cover' }}
          priority
          sizes="100vw"
        />
      </div>

      {/* Overlay */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: 'linear-gradient(135deg, rgba(30, 87, 0, 0.85) 0%, rgba(60, 139, 18, 0.75) 100%)',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Container className="position-relative" style={{ zIndex: 2 }}>
        <Row className="align-items-center">
          <Col lg={8} xl={7}>
            <div className="text-white py-5">
              <h1 className="display-3 fw-bold mb-4 text-white fade-in-up">
                Elevate Your Outdoor Spaces with Sweetlandscapes
              </h1>
              <p className="lead mb-4 text-white-50 fade-in-up" style={{ animationDelay: '0.2s', fontSize: '1.25rem' }}>
                Expert garden design and landscaping services for homeowners in the South East
              </p>
              <div className="d-flex flex-wrap gap-3 fade-in-up" style={{ animationDelay: '0.4s' }}>
                <Button 
                  href="#contact" 
                  variant="light" 
                  size="lg"
                  className="px-4 py-3 fw-semibold"
                >
                  Get a Free Quote
                </Button>
                <Button 
                  href="tel:07788283455" 
                  variant="outline-light" 
                  size="lg"
                  className="px-4 py-3 fw-semibold"
                >
                  Call Us Today
                </Button>
              </div>
              <div className="mt-5 d-flex flex-wrap gap-4 text-white fade-in-up" style={{ animationDelay: '0.6s' }}>
                <div>
                  <div className="h2 fw-bold mb-0">15+</div>
                  <div className="text-white-50">Years Experience</div>
                </div>
                <div>
                  <div className="h2 fw-bold mb-0">500+</div>
                  <div className="text-white-50">Projects Completed</div>
                </div>
                <div>
                  <div className="h2 fw-bold mb-0">100%</div>
                  <div className="text-white-50">Satisfaction</div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Scroll Indicator */}
      <div 
        className="position-absolute bottom-0 start-50 translate-middle-x mb-4"
        style={{ zIndex: 2 }}
      >
        <a 
          href="#services" 
          className="text-white text-decoration-none d-flex flex-column align-items-center"
          aria-label="Scroll to services section"
        >
          <span className="mb-2">Scroll Down</span>
          <span className="fs-4">↓</span>
        </a>
      </div>
    </section>
  );
}
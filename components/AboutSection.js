'use client';

import Image from 'next/image';
import { Container, Row, Col } from 'react-bootstrap';

/**
 * About Section with split layout
 * Company background, experience, and values
 */
export default function AboutSection() {
  return (
    <section id="about" className="py-5 bg-secondary-custom">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <div className="position-relative">
              <div className="rounded-3 overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1758524054544-577c87b046f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwxfHxHYXJkZW4lMjBEZXNpZ24lMjB0ZWFtfGVufDB8MHx8fDE3NjQ2ODMwODB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Sweetlandscapes Team"
                  width={600}
                  height={700}
                  style={{ objectFit: 'cover', width: '100%', height: 'auto' }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {/* Decorative Element */}
              <div 
                className="position-absolute bg-accent-custom rounded-3"
                style={{
                  width: '200px',
                  height: '200px',
                  bottom: '-30px',
                  right: '-30px',
                  zIndex: -1,
                }}
              />
            </div>
          </Col>

          <Col lg={6}>
            <div>
              <h2 className="display-4 fw-bold mb-4">About Sweetlandscapes</h2>
              <p className="lead text-secondary mb-4">
                Sweetlandscapes is a leading landscape design and maintenance company serving homeowners in the South East region. With over 15 years of experience, our team of skilled designers and landscapers are dedicated to transforming outdoor spaces into beautiful, functional, and sustainable havens.
              </p>
              <p className="text-secondary mb-4">
                From comprehensive garden design to expert fencing, paving, and walling, we take pride in delivering exceptional results that exceed our clients' expectations. Our commitment to quality craftsmanship, attention to detail, and use of eco-friendly materials sets us apart in the industry.
              </p>

              <Row className="g-4 mt-4">
                <Col sm={6}>
                  <div className="d-flex align-items-start">
                    <div className="flex-shrink-0 me-3">
                      <div 
                        className="bg-primary-custom text-white rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: '50px', height: '50px' }}
                      >
                        <span className="fs-4">✓</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="h5 mb-2">Expert Team</h4>
                      <p className="text-secondary mb-0">Skilled professionals with years of experience</p>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-start">
                    <div className="flex-shrink-0 me-3">
                      <div 
                        className="bg-primary-custom text-white rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: '50px', height: '50px' }}
                      >
                        <span className="fs-4">✓</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="h5 mb-2">Quality Materials</h4>
                      <p className="text-secondary mb-0">Premium, eco-friendly materials for lasting results</p>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-start">
                    <div className="flex-shrink-0 me-3">
                      <div 
                        className="bg-primary-custom text-white rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: '50px', height: '50px' }}
                      >
                        <span className="fs-4">✓</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="h5 mb-2">Customer Focused</h4>
                      <p className="text-secondary mb-0">Your vision and satisfaction are our priority</p>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-start">
                    <div className="flex-shrink-0 me-3">
                      <div 
                        className="bg-primary-custom text-white rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: '50px', height: '50px' }}
                      >
                        <span className="fs-4">✓</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="h5 mb-2">Guaranteed Work</h4>
                      <p className="text-secondary mb-0">All projects backed by our quality guarantee</p>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
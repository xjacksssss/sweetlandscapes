'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Carousel } from 'react-bootstrap';

/**
 * Testimonials Section with carousel
 * Displays customer reviews and ratings
 */
export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      location: 'Brighton',
      rating: 5,
      text: 'Sweetlandscapes transformed our overgrown garden into a beautiful oasis. Their attention to detail and professionalism was outstanding. The team was punctual, courteous, and the final result exceeded our expectations!',
      image: '👩',
    },
    {
      name: 'James Thompson',
      location: 'Guildford',
      rating: 5,
      text: 'We hired Sweetlandscapes for a complete patio redesign and fencing installation. The quality of their work is exceptional, and they completed everything on time and within budget. Highly recommended!',
      image: '👨',
    },
    {
      name: 'Emma Richards',
      location: 'Canterbury',
      rating: 5,
      text: 'From the initial consultation to the final touches, Sweetlandscapes provided excellent service. They listened to our ideas and created a garden design that perfectly suits our lifestyle. Absolutely delighted!',
      image: '👩',
    },
    {
      name: 'Michael Davis',
      location: 'Tunbridge Wells',
      rating: 5,
      text: 'Professional, reliable, and skilled. Sweetlandscapes installed a stunning stone wall and transformed our front garden. Their eco-friendly approach and commitment to quality really sets them apart.',
      image: '👨',
    },
  ];

  return (
    <section id="testimonials" className="py-5">
      <Container>
        <Row className="mb-5">
          <Col lg={8} className="mx-auto text-center">
            <h2 className="display-4 fw-bold mb-3">What Our Customers Say</h2>
            <p className="lead text-secondary">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </Col>
        </Row>

        <Row>
          <Col lg={10} xl={8} className="mx-auto">
            <Carousel 
              indicators={true} 
              controls={true}
              interval={5000}
              className="testimonial-carousel"
            >
              {testimonials.map((testimonial, index) => (
                <Carousel.Item key={index}>
                  <Card className="border-0 shadow-lg p-4">
                    <Card.Body className="text-center p-4">
                      <div className="mb-4" style={{ fontSize: '4rem' }}>
                        {testimonial.image}
                      </div>
                      <div className="mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <span key={i} className="text-warning fs-4">★</span>
                        ))}
                      </div>
                      <blockquote className="mb-4">
                        <p className="fs-5 text-secondary fst-italic">
                          "{testimonial.text}"
                        </p>
                      </blockquote>
                      <div>
                        <div className="fw-bold fs-5 text-primary-custom">
                          {testimonial.name}
                        </div>
                        <div className="text-secondary">
                          {testimonial.location}
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Carousel.Item>
              ))}
            </Carousel>
          </Col>
        </Row>

        <Row className="mt-5">
          <Col className="text-center">
            <div className="d-inline-flex align-items-center gap-3 bg-primary-custom text-white rounded-pill px-5 py-3">
              <span className="fs-3">⭐</span>
              <div className="text-start">
                <div className="fw-bold fs-4">5.0 Rating</div>
                <div className="small">Based on 100+ reviews</div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
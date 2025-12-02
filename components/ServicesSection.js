'use client';

import Image from 'next/image';
import { Container, Row, Col, Card } from 'react-bootstrap';

/**
 * Services Section showcasing all offered services
 * Grid layout with cards and images
 */
export default function ServicesSection() {
  const services = [
    {
      title: 'Garden Design',
      description: 'Award-winning garden design expertise tailored to your vision. We create stunning outdoor spaces that blend beauty with functionality, transforming your garden into a personal paradise.',
      image: 'https://images.unsplash.com/photo-1703113690930-fc391676e0de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwxfHxHYXJkZW4lMjBEZXNpZ24lMjB0b29scyUyMGVxdWlwbWVudHxlbnwwfDB8fHwxNzY0NjgzMDgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      icon: '🌿',
    },
    {
      title: 'Fencing and Walling',
      description: 'Professional fencing and walling services to define and secure your property. From traditional timber fences to elegant stone walls, we deliver quality craftsmanship that stands the test of time.',
      image: 'https://images.unsplash.com/photo-1581166418878-11f0dde922c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwyfHxHYXJkZW4lMjBEZXNpZ24lMjB0b29scyUyMGVxdWlwbWVudHxlbnwwfDB8fHwxNzY0NjgzMDgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      icon: '🧱',
    },
    {
      title: 'Paving and Patios',
      description: 'Expert paving and patio installation to create beautiful outdoor living spaces. Using premium materials and eco-friendly practices, we design patios that enhance your home and lifestyle.',
      image: 'https://images.unsplash.com/photo-1515697615578-810b69ac287a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MzcxMzl8MHwxfHNlYXJjaHwzfHxHYXJkZW4lMjBEZXNpZ24lMjB0b29scyUyMGVxdWlwbWVudHxlbnwwfDB8fHwxNzY0NjgzMDgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      icon: '🏗️',
    },
  ];

  return (
    <section id="services" className="py-5 bg-secondary-custom">
      <Container>
        <Row className="mb-5">
          <Col lg={8} className="mx-auto text-center">
            <h2 className="display-4 fw-bold mb-3">Our Services</h2>
            <p className="lead text-secondary">
              Comprehensive landscaping solutions tailored to transform your outdoor spaces
            </p>
          </Col>
        </Row>

        <Row className="g-4">
          {services.map((service, index) => (
            <Col key={index} md={6} lg={4}>
              <Card className="h-100 border-0 shadow-sm">
                <div className="position-relative" style={{ height: '250px' }}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div 
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{
                      background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.3))',
                    }}
                  />
                </div>
                <Card.Body className="p-4">
                  <div className="d-flex align-items-center mb-3">
                    <span className="fs-2 me-3">{service.icon}</span>
                    <Card.Title className="mb-0 h4">{service.title}</Card.Title>
                  </div>
                  <Card.Text className="text-secondary">
                    {service.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
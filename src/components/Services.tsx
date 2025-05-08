import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Services.css';

const services = [
  {
    number: '01',
    title: 'Luxury Residences',
    description: 'Discover our curated selection of luxury homes, designed for those who seek elegance and exclusivity in every detail.',
    image: '/assets/S1.jpg',
    icon: '🏛️', // Unicode symbol for a building (Luxury Residences)
  },
  {
    number: '02',
    title: 'Eco Green Buildings',
    description: 'Explore sustainable properties that blend modern design with eco-friendly technology, perfect for a greener lifestyle.',
    image: '/assets/S2.jpg',
    icon: '🌱', // Unicode symbol for a plant (Eco Green Buildings)
  },
  {
    number: '03',
    title: 'Unique Vacation Homes',
    description: 'Find your perfect getaway with our unique vacation homes, offering unparalleled comfort in breathtaking locations.',
    image: '/assets/S3.jpg',
    icon: '🧳', // Unicode symbol for a suitcase (Unique Vacation Homes)
  },
];

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        {/* Header Section */}
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="services-pretitle">What We Offer</h2>
          <h3 className="services-title">Comprehensive Real Estate Solutions</h3>
          <p className="services-description">
            Our comprehensive services encompass luxury property sales, sustainable green building investments, and premium vacation rentals.
          </p>
        </motion.div>

        {/* Services Content */}
        <div className="services-content">
          {/* Details Section */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              className="service-details"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="service-details-content">
                <span className="service-icon">{services[activeService].icon}</span>
                <h3 className="service-details-title">{services[activeService].title}</h3>
                <p className="service-details-description">{services[activeService].description}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Image Section */}
          <div className="service-details-image-wrapper">
            <img
              src={services[activeService].image}
              alt={services[activeService].title}
              className="service-details-image"
            />
          </div>

          {/* Services List (Tabs) */}
          <div className="services-list">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className={`service-tab ${activeService === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveService(index)}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="service-tab-content">
                  <span className="service-number">{service.number}</span>
                  <h4 className="service-tab-title">{service.title}</h4>
                </div>
                <span className="service-arrow">➔</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
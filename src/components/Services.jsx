import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Star, X, Clock, IndianRupee, ArrowRight } from 'lucide-react';
import './Services.css';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [searchLocation, setSearchLocation] = useState('');
  const [filteredServices, setFilteredServices] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const servicesData = [
    {
      id: 1,
      title: "Hair Styling",
      category: "hair",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      shortDesc: "Professional cuts & styling",
      fullDesc: "Transform your look with our expert hair styling services. From trendy cuts to classic styles, our certified stylists will create the perfect look for you.",
      duration: "1-2 hours",
      price: "₹999 - ₹2999",
      features: [
        "Professional consultation",
        "Customized haircut",
        "Styling & blow dry",
        "Hair care advice"
      ],
      locations: ["New Delhi", "Mumbai", "Zirakpur", "Mohali"],
      professionals: 45,
      rating: 4.8
    },
    {
      id: 2,
      title: "Makeup Artistry",
      category: "makeup",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      shortDesc: "Flawless makeup for any occasion",
      fullDesc: "Our professional makeup artists will enhance your natural beauty for any event - from casual outings to special occasions and weddings.",
      duration: "1-3 hours",
      price: "₹1499 - ₹4999",
      features: [
        "Skin preparation",
        "Custom makeup look",
        "Long-lasting formulas",
        "Touch-up kit"
      ],
      locations: ["New Delhi", "Mumbai", "Gurgaon", "Chandigarh"],
      professionals: 32,
      rating: 4.9
    },
    {
      id: 3,
      title: "Skincare Treatments",
      category: "skincare",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      shortDesc: "Luxurious facials & treatments",
      fullDesc: "Pamper your skin with our premium skincare treatments designed to address your specific skin concerns and give you a radiant glow.",
      duration: "1-2 hours",
      price: "₹1299 - ₹3999",
      features: [
        "Skin analysis",
        "Deep cleansing",
        "Customized treatment",
        "Aftercare advice"
      ],
      locations: ["New Delhi", "Bangalore", "Hyderabad", "Kolkata"],
      professionals: 28,
      rating: 4.7
    },
    {
      id: 4,
      title: "Nail Care & Art",
      category: "nails",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      shortDesc: "Manicures & creative nail art",
      fullDesc: "Express your style with our creative nail services. From classic manicures to intricate nail art designs, we've got you covered.",
      duration: "45-90 mins",
      price: "₹599 - ₹1999",
      features: [
        "Nail shaping & care",
        "Cuticle treatment",
        "Creative designs",
        "Long-lasting polish"
      ],
      locations: ["New Delhi", "Mumbai", "Chennai", "Pune"],
      professionals: 25,
      rating: 4.6
    },
    {
      id: 5,
      title: "Bridal Packages",
      category: "bridal",
      image: "https://shaadiwish.com/blog/wp-content/uploads/2022/01/bridal-photos-1-1024x695.jpg",
      shortDesc: "Special wedding packages",
      fullDesc: "Make your special day perfect with our comprehensive bridal packages including makeup, hair, mehndi, and pre-wedding skincare.",
      duration: "3-6 hours",
      price: "₹8999 - ₹29999",
      features: [
        "Trial sessions",
        "Bridal makeup & hair",
        "Mehndi application",
        "Pre-bridal skincare"
      ],
      locations: ["New Delhi", "Mumbai", "Jaipur", "Udaipur"],
      professionals: 18,
      rating: 4.9
    },
    {
      id: 6,
      title: "Spa & Massage",
      category: "spa",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      shortDesc: "Relaxing massage therapies",
      fullDesc: "Rejuvenate your body and mind with our therapeutic spa treatments and massage therapies performed by certified therapists.",
      duration: "1-3 hours",
      price: "₹1999 - ₹5999",
      features: [
        "Aromatherapy",
        "Stress relief massage",
        "Body treatments",
        "Relaxation techniques"
      ],
      locations: ["New Delhi", "Bangalore", "Goa", "Mumbai"],
      professionals: 22,
      rating: 4.8
    },
  ];

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'hair', name: 'Hair' },
    { id: 'makeup', name: 'Makeup' },
    { id: 'skincare', name: 'Skincare' },
    { id: 'nails', name: 'Nails' },
    { id: 'bridal', name: 'Bridal' },
    { id: 'spa', name: 'Spa' },
  ];

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      let filtered = servicesData;
      if (activeFilter !== 'all') {
        filtered = filtered.filter(service => service.category === activeFilter);
      }
      if (searchLocation) {
        filtered = filtered.filter(service =>
          service.locations.some(location =>
            location.toLowerCase().includes(searchLocation.toLowerCase())
          )
        );
      }
      setFilteredServices(filtered);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchLocation, activeFilter]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="home-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="services-hero-content"
          >
            <h1 className="services-hero-title">
              Our Premium <span className="gradient-text">Beauty Services</span>
            </h1>
            <p className="services-hero-subtitle">
              Expert care delivered by certified professionals in your city.
            </p>

            <div className="services-search-container">
              <div className="services-search-box glass-card">
                <Search className="search-icon" size={20} />
                <input
                  type="text"
                  placeholder="Search by location (e.g., New Delhi)..."
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="services-search-input"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="services-categories-section">
        <div className="home-container">
          <div className="services-categories-container">
            {categories.map(category => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`category-chip ${activeFilter === category.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(category.id)}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="home-container">
          {isLoading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Curating services for you...</p>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="services-grid"
            >
              {filteredServices.map(service => (
                <motion.div
                  key={service.id}
                  variants={cardVariants}
                  whileHover={{ y: -10 }}
                  className="service-card glass-card"
                  onClick={() => setSelectedService(service)}
                >
                  <div className="service-img-wrapper">
                    <img src={service.image} alt={service.title} />
                    <div className="service-rating">
                      <Star size={12} fill="white" />
                      {service.rating}
                    </div>
                  </div>
                  <div className="service-info">
                    <h3>{service.title}</h3>
                    <p>{service.shortDesc}</p>
                    <div className="service-bottom">
                      <span className="price-tag">{service.price}</span>
                      <button className="view-btn">View <ArrowRight size={16} /></button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="modal-content glass-card"
              onClick={e => e.stopPropagation()}
            >
              <button className="close-modal" onClick={() => setSelectedService(null)}>
                <X size={24} />
              </button>

              <div className="modal-body">
                <div className="modal-info">
                  <span className="category-badge">{selectedService.category}</span>
                  <h2>{selectedService.title}</h2>
                  <div className="modal-meta">
                    <div className="meta-item"><Clock size={16} /> {selectedService.duration}</div>
                    <div className="meta-item"><Star size={16} fill="#ff4d8d" color="#ff4d8d" /> {selectedService.rating}</div>
                  </div>
                  <p className="full-desc">{selectedService.fullDesc}</p>

                  <div className="features-list">
                    <h4>What's included:</h4>
                    <ul>
                      {selectedService.features.map((f, i) => (
                        <li key={i}><CheckCircle size={14} className="check-icon" /> {f}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-footer">
                    <div className="modal-price">
                      <span>Starting from</span>
                      <h3>{selectedService.price}</h3>
                    </div>
                    <button className="book-now-btn" onClick={() => window.location.href = '/bookings'}>
                      Book Now
                    </button>
                  </div>
                </div>
                <div className="modal-img">
                  <img src={selectedService.image} alt={selectedService.title} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CheckCircle = ({ size, className }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round" className={className}
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default Services;
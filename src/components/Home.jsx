import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Calendar, CheckCircle, ShieldCheck, ArrowRight, Star, Heart } from 'lucide-react';
import './Home.css';

const Home = ({ isAuthenticated }) => {
  const [currentQuote, setCurrentQuote] = useState(0);
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const quotes = [
    {
      text: "Beauty begins the moment you decide to be yourself.",
      author: "Coco Chanel"
    },
    {
      text: "Confidence is the best business card you can carry.",
      author: "Unknown"
    },
    {
      text: "Invest in your skin. It is going to represent you for a long time.",
      author: "Linden Tyler"
    },
  ];

  const services = [
    {
      id: 1,
      title: "Hair Styling",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      shortDesc: "Professional cuts & styling"
    },
    {
      id: 2,
      title: "Makeup Artistry",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      shortDesc: "Flawless makeup for any occasion"
    },
    {
      id: 3,
      title: "Skincare",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      shortDesc: "Luxurious facials & treatments"
    },
    {
      id: 4,
      title: "Nail Care",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      shortDesc: "Manicures & creative nail art"
    },
  ];

  const handleHeroBooking = () => {
    navigate(isAuthenticated ? '/bookings' : '/login');
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section id="home" className="home-hero">
        <div className="home-hero-bg">
          <motion.div style={{ y: y1 }} className="hero-circle circle-1" />
          <motion.div style={{ y: y1 }} className="hero-circle circle-2" />
        </div>
        <div className="home-container">
          <div className="home-hero-layout">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="home-hero-content"
            >
              <div className="announcement-badge">
                <Sparkles size={16} />
                <span>Premium Beauty Experience</span>
              </div>
              <h1 className="home-hero-title">
                Elevate Your Style At <span className="gradient-text">StyleNest</span>
              </h1>
              <p className="home-hero-subtitle">
                Experience world-class beauty services at your fingertips. Discover the perfect transformation tailored just for you.
              </p>
              <div className="home-hero-buttons">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleHeroBooking}
                  className="home-btn-primary"
                >
                  Book Appointment <ArrowRight size={20} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/services')}
                  className="home-btn-secondary"
                >
                  Explore Services
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="home-hero-image-wrapper"
            >
              <div className="image-glass-card">
                <img
                  src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Beauty Transformation"
                  className="hero-main-img"
                />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="floating-card rating-card"
                >
                  <Star fill="#ff4d8d" color="#ff4d8d" size={16} />
                  <span>4.9/5 Rating</span>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, delay: 0.5 }}
                  className="floating-card reviews-card"
                >
                  <Heart fill="#ff4d8d" color="#ff4d8d" size={16} />
                  <span>5k+ Reviews</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="home-services-section">
        <div className="home-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="section-header"
          >
            <motion.h2 variants={itemVariants} className="home-section-title">Our Premium Services</motion.h2>
            <motion.p variants={itemVariants} className="home-section-subtitle">Discover our range of beauty services delivered by verified professionals</motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="home-services-grid"
          >
            {services.map(service => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="home-service-card glass-card"
              >
                <div className="home-service-image">
                  <img src={service.image} alt={service.title} />
                  <div className="home-service-overlay">
                    <button onClick={() => navigate('/bookings')} className="home-service-book-btn">
                      Book Now
                    </button>
                  </div>
                </div>
                <div className="home-service-content">
                  <h3>{service.title}</h3>
                  <p>{service.shortDesc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats/Features Section */}
      <section className="home-features-section">
        <div className="home-container">
          <div className="features-glass-container glass-card">
            <div className="home-features-grid">
              <div className="home-feature-card">
                <div className="feature-icon"><ShieldCheck size={40} /></div>
                <h3>Verified Experts</h3>
                <p>Top-rated professionals vetted for quality.</p>
              </div>
              <div className="home-feature-card">
                <div className="feature-icon"><Calendar size={40} /></div>
                <h3>Easy Booking</h3>
                <p>Schedule visits in less than 60 seconds.</p>
              </div>
              <div className="home-feature-card">
                <div className="feature-icon"><CheckCircle size={40} /></div>
                <h3>Quality Care</h3>
                <p>Guaranteed satisfaction with every service.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="home-quotes-section">
        <div className="home-container">
          <div className="home-quote-container glass-card">
            <motion.div
              key={currentQuote}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="home-quote-slide"
            >
              <p className="home-quote-text">"{quotes[currentQuote].text}"</p>
              <p className="home-quote-author">-{quotes[currentQuote].author}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="home-container">
          <div className="home-footer-content">
            <div className="home-footer-section">
              <div className="home-footer-logo">
                <Sparkles color="#ff4d8d" />
                <span>StyleNest</span>
              </div>
              <p>Redefining beauty standards through professional care.</p>
            </div>
            <div className="home-footer-section">
              <h3>Quick Links</h3>
              <ul>
                <li onClick={() => navigate('/')}>Home</li>
                <li onClick={() => navigate('/services')}>Services</li>
                <li onClick={() => navigate('/bookings')}>Bookings</li>
              </ul>
            </div>
            <div className="home-footer-section">
              <h3>Contact</h3>
              <p>New Delhi, India</p>
              <p>support@stylenest.com</p>
            </div>
          </div>
          <div className="home-footer-bottom">
            <p>&copy; 2024 StyleNest. Backend Free Edition. Built by Deepak Chauhan</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
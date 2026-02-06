import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Star, X, Briefcase, Languages, ShieldCheck, ArrowRight } from 'lucide-react';
import './Professionals.css';

const Professionals = () => {
  const [selectedProfessional, setSelectedProfessional] = useState(null);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchService, setSearchService] = useState('');
  const [filteredProfessionals, setFilteredProfessionals] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const professionalsData = [
    {
      id: 1,
      name: "Avi Bindra",
      profession: "Senior Hair Stylist",
      experience: "8 years",
      rating: 4.9,
      reviews: 127,
      image: "https://tse4.mm.bing.net/th/id/OIP.rqSyNdNCWpMTISGa9JXuHwHaHa?pid=ImgDet&w=474&h=474&rs=1&o=7&rm=3",
      services: ["Hair Cutting", "Hair Coloring", "Hair Treatment", "Bridal Hairstyling"],
      location: "Ludhiana",
      address: "2421, Beauty Avenue, Connaught Place",
      priceRange: "₹999 - ₹2999",
      availability: "Mon-Sat: 9AM-7PM",
      description: "Specialized in modern haircuts and color techniques with extensive experience in bridal hairstyling.",
      certifications: ["Certified Hair Expert", "Advanced Color Specialist"],
      languages: ["English", "Hindi", "Punjabi"],
    },
    {
      id: 2,
      name: "Sana Chauhan",
      profession: "Makeup Artist",
      experience: "6 years",
      rating: 4.8,
      reviews: 89,
      image: "https://tse1.explicit.bing.net/th/id/OIP.iAryT3aj7a_fbTpWrJtDzQHaNK?rs=1&pid=ImgDetMain&o=7&rm=3",
      services: ["Bridal Makeup", "Party Makeup", "Editorial Makeup", "Skincare"],
      location: "Chandigarh",
      address: "17-D, Fashion Street, Chandigarh",
      priceRange: "₹1499 - ₹4999",
      availability: "Tue-Sun: 10AM-8PM",
      description: "Expert in bridal and special occasion makeup with a focus on natural, glowing looks.",
      certifications: ["Professional Makeup Artist", "Bridal Specialist"],
      languages: ["English", "Hindi", "Punjabi"],
    },
    {
      id: 3,
      name: "Bhumika Behl",
      profession: "Skincare Specialist",
      experience: "10 years",
      rating: 4.9,
      reviews: 156,
      image: "https://tse3.mm.bing.net/th/id/OIP.6sP7sB37iNqS-PTMS8O_nwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      services: ["Facials", "Chemical Peels", "Acne Treatment", "Anti-aging"],
      location: "Delhi",
      address: "78, Skin Care Center, New Delhi",
      priceRange: "₹1299 - ₹3999",
      availability: "Mon-Fri: 8AM-6PM",
      description: "Dermatology-trained skincare expert specializing in acne treatment and anti-aging solutions.",
      certifications: ["Certified Dermatologist", "Advanced Skincare"],
      languages: ["English", "Hindi"],
    },
    {
      id: 4,
      name: "Rahul Kapoor",
      profession: "Nail Artist",
      experience: "5 years",
      rating: 4.7,
      reviews: 67,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      services: ["Manicure", "Pedicure", "Nail Art", "Gel Nails"],
      location: "Chandigarh",
      address: "23, Nail Studio, Sector 17",
      priceRange: "₹599 - ₹1999",
      availability: "Wed-Mon: 10AM-7PM",
      description: "Creative nail artist known for intricate designs and premium nail care services.",
      certifications: ["Certified Nail Technician", "Nail Art Specialist"],
      languages: ["English", "Hindi", "Punjabi"],
    },
  ];

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      let filtered = professionalsData;
      if (activeFilter !== 'all') {
        filtered = filtered.filter(p => p.profession.toLowerCase().includes(activeFilter));
      }
      if (searchLocation) {
        filtered = filtered.filter(p => p.location.toLowerCase().includes(searchLocation.toLowerCase()));
      }
      setFilteredProfessionals(filtered);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchLocation, activeFilter]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="pro-page">
      <section className="pro-hero">
        <div className="home-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="pro-hero-content"
          >
            <h1 className="pro-hero-title">Meet Our <span className="gradient-text">Experts</span></h1>
            <p className="pro-hero-subtitle">World-class professionals vetted for excellence.</p>

            <div className="pro-search-wrapper glass-card">
              <div className="pro-search-field">
                <MapPin size={20} className="field-icon" />
                <input
                  type="text"
                  placeholder="Location..."
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                />
              </div>
              <div className="pro-search-divider" />
              <div className="pro-search-field">
                <Search size={20} className="field-icon" />
                <input
                  type="text"
                  placeholder="Specialty..."
                  value={activeFilter === 'all' ? '' : activeFilter}
                  onChange={(e) => setActiveFilter(e.target.value || 'all')}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pro-grid-section">
        <div className="home-container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="pro-grid"
          >
            {filteredProfessionals.map(pro => (
              <motion.div
                key={pro.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="pro-card glass-card"
                onClick={() => setSelectedProfessional(pro)}
              >
                <div className="pro-card-img">
                  <img src={pro.image} alt={pro.name} />
                  <div className="pro-badge"><ShieldCheck size={14} /> Verified</div>
                </div>
                <div className="pro-card-info">
                  <div className="pro-card-header">
                    <h3>{pro.name}</h3>
                    <div className="pro-rating"><Star size={14} fill="#ff4d8d" color="#ff4d8d" /> {pro.rating}</div>
                  </div>
                  <p className="pro-title">{pro.profession}</p>
                  <div className="pro-meta">
                    <span className="meta-item"><Briefcase size={14} /> {pro.experience}</span>
                    <span className="meta-item"><MapPin size={14} /> {pro.location}</span>
                  </div>
                  <div className="pro-tags">
                    {pro.services.slice(0, 2).map((s, i) => (
                      <span key={i} className="pro-tag">{s}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProfessional && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setSelectedProfessional(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="pro-modal glass-card"
              onClick={e => e.stopPropagation()}
            >
              <button className="close-modal" onClick={() => setSelectedProfessional(null)}>
                <X size={24} />
              </button>

              <div className="pro-modal-body">
                <div className="pro-modal-sidebar">
                  <img src={selectedProfessional.image} alt={selectedProfessional.name} />
                  <div className="pro-sidebar-stats">
                    <div className="stat-item">
                      <strong>{selectedProfessional.rating}</strong>
                      <span>Rating</span>
                    </div>
                    <div className="stat-item">
                      <strong>{selectedProfessional.reviews}</strong>
                      <span>Reviews</span>
                    </div>
                  </div>
                </div>

                <div className="pro-modal-main">
                  <div className="pro-modal-header">
                    <h2>{selectedProfessional.name}</h2>
                    <p>{selectedProfessional.profession}</p>
                  </div>

                  <div className="pro-section">
                    <h4>About</h4>
                    <p>{selectedProfessional.description}</p>
                  </div>

                  <div className="pro-section">
                    <h4>Specialties</h4>
                    <div className="pro-tags-large">
                      {selectedProfessional.services.map((s, i) => (
                        <span key={i} className="pro-tag-large">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div className="pro-section">
                    <h4>Details</h4>
                    <div className="pro-details-grid">
                      <div className="detail-box">
                        <Languages size={18} />
                        <span>{selectedProfessional.languages.join(', ')}</span>
                      </div>
                      <div className="detail-box">
                        <Briefcase size={18} />
                        <span>{selectedProfessional.experience} Exp</span>
                      </div>
                    </div>
                  </div>

                  <div className="pro-modal-footer">
                    <button className="book-btn-large" onClick={() => window.location.href = '/bookings'}>
                      Book Appointment <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Professionals;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scissors,
  User,
  Calendar,
  CreditCard,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Clock,
  Sparkles,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import './Bookings.css';

const Bookings = ({ isAuthenticated, user }) => {
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProfessional, setSelectedProfessional] = useState(null);
  const [selectedDateTime, setSelectedDateTime] = useState('');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user && isAuthenticated) {
      setCustomerInfo(prev => ({
        ...prev,
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || ''
      }));
    }
  }, [user, isAuthenticated]);

  const services = [
    { id: 1, title: "Hair Styling", duration: "1-2 hours", price: "₹1999", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400" },
    { id: 2, title: "Makeup Artistry", duration: "1-3 hours", price: "₹2999", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400" },
    { id: 3, title: "Skincare", duration: "1-2 hours", price: "₹2499", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400" },
    { id: 4, title: "Nail Care", duration: "45-90 mins", price: "₹1299", image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400" },
  ];

  const professionals = [
    { id: 1, name: "Avi Bindra", role: "Sr. Stylist", image: "https://tse4.mm.bing.net/th/id/OIP.rqSyNdNCWpMTISGa9JXuHwHaHa?w=400" },
    { id: 2, name: "Sana Chauhan", role: "Makeup Artist", image: "https://tse1.explicit.bing.net/th/id/OIP.iAryT3aj7a_fbTpWrJtDzQHaNK?w=400" },
    { id: 3, name: "Bhumika Behl", role: "Skin Expert", image: "https://tse3.mm.bing.net/th/id/OIP.6sP7sB37iNqS-PTMS8O_nwHaHa?w=400" },
  ];

  const timeSlots = ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM", "06:00 PM"];

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { bookingsAPI } = await import('../utils/api');
      const response = await bookingsAPI.create({
        service: selectedService,
        professional: selectedProfessional,
        dateTime: selectedDateTime,
        customer: customerInfo,
        totalAmount: selectedService.price,
        paymentMethod
      });

      setBookingDetails(response.booking);
      setOrderConfirmed(true);
      setBookingStep(5);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const StepIndicator = () => (
    <div className="booking-steps-nav">
      {[1, 2, 3, 4].map(step => (
        <React.Fragment key={step}>
          <div className={`step-item ${bookingStep >= step ? 'active' : ''}`}>
            {bookingStep > step ? <CheckCircle size={20} /> : <span>{step}</span>}
          </div>
          {step < 4 && <div className={`step-line ${bookingStep > step ? 'active' : ''}`} />}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="bookings-page">
      <section className="bookings-hero">
        <div className="home-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bookings-hero-card glass-card"
          >
            <div className="bookings-hero-header">
              <Sparkles className="header-icon" />
              <h1>Book Your Experience</h1>
              <p>Tailored beauty services, just a few clicks away.</p>
            </div>

            {isAuthenticated ? (
              <>
                {bookingStep < 5 && <StepIndicator />}

                <div className="booking-content-area">
                  <AnimatePresence mode="wait">
                    {bookingStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="booking-step-container"
                      >
                        <h2 className="step-title">Choose a Service</h2>
                        <div className="booking-grid">
                          {services.map(s => (
                            <motion.div
                              key={s.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className={`booking-card ${selectedService?.id === s.id ? 'selected' : ''}`}
                              onClick={() => { setSelectedService(s); setBookingStep(2); }}
                            >
                              <img src={s.image} alt={s.title} />
                              <div className="card-info">
                                <h3>{s.title}</h3>
                                <div className="card-meta">
                                  <span>{s.duration}</span>
                                  <span className="price">{s.price}</span>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {bookingStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="booking-step-container"
                      >
                        <button className="back-btn" onClick={() => setBookingStep(1)}><ArrowLeft size={16} /> Back</button>
                        <h2 className="step-title">Select Professional</h2>
                        <div className="booking-grid">
                          {professionals.map(p => (
                            <motion.div
                              key={p.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className={`booking-card pro-card ${selectedProfessional?.id === p.id ? 'selected' : ''}`}
                              onClick={() => { setSelectedProfessional(p); setBookingStep(3); }}
                            >
                              <img src={p.image} alt={p.name} />
                              <div className="card-info text-center">
                                <h3>{p.name}</h3>
                                <p>{p.role}</p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {bookingStep === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="booking-step-container"
                      >
                        <button className="back-btn" onClick={() => setBookingStep(2)}><ArrowLeft size={16} /> Back</button>
                        <h2 className="step-title">Pick Date & Time</h2>
                        <div className="datetime-layout">
                          <div className="date-picker glass-card">
                            <Calendar size={20} />
                            <input
                              type="date"
                              min={new Date().toISOString().split('T')[0]}
                              onChange={(e) => setSelectedDateTime(e.target.value + ' - ' + (selectedDateTime.split(' - ')[1] || '09:00 AM'))}
                            />
                          </div>
                          <div className="time-grid">
                            {timeSlots.map(t => (
                              <button
                                key={t}
                                className={`time-slot ${selectedDateTime.includes(t) ? 'active' : ''}`}
                                onClick={() => setSelectedDateTime(selectedDateTime.split(' - ')[0] + ' - ' + t)}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                          <button
                            className="continue-btn"
                            disabled={!selectedDateTime || selectedDateTime.length < 10}
                            onClick={() => setBookingStep(4)}
                          >
                            Continue to Payment <ArrowRight size={18} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {bookingStep === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="booking-step-container"
                      >
                        <button className="back-btn" onClick={() => setBookingStep(3)}><ArrowLeft size={16} /> Back</button>
                        <div className="payment-layout">
                          <form onSubmit={handlePaymentSubmit} className="payment-form">
                            <h2 className="step-title">Confirm Details</h2>
                            <div className="form-grid">
                              <div className="input-group">
                                <User size={18} />
                                <input placeholder="Full Name" value={customerInfo.name} onChange={e => setCustomerInfo({ ...customerInfo, name: e.target.value })} required />
                              </div>
                              <div className="input-group">
                                <Mail size={18} />
                                <input type="email" placeholder="Email" value={customerInfo.email} onChange={e => setCustomerInfo({ ...customerInfo, email: e.target.value })} required />
                              </div>
                              <div className="input-group">
                                <Phone size={18} />
                                <input placeholder="Phone" value={customerInfo.phone} onChange={e => setCustomerInfo({ ...customerInfo, phone: e.target.value })} required />
                              </div>
                              <div className="input-group">
                                <MapPin size={18} />
                                <input placeholder="Address" value={customerInfo.address} onChange={e => setCustomerInfo({ ...customerInfo, address: e.target.value })} required />
                              </div>
                            </div>

                            <div className="payment-methods">
                              <label className={`method-chip ${paymentMethod === 'card' ? 'active' : ''}`}>
                                <input type="radio" value="card" checked={paymentMethod === 'card'} onChange={e => setPaymentMethod(e.target.value)} />
                                <CreditCard size={18} /> Card
                              </label>
                              <label className={`method-chip ${paymentMethod === 'upi' ? 'active' : ''}`}>
                                <input type="radio" value="upi" checked={paymentMethod === 'upi'} onChange={e => setPaymentMethod(e.target.value)} />
                                <Phone size={18} /> UPI
                              </label>
                            </div>

                            <button type="submit" className="pay-btn" disabled={loading}>
                              {loading ? "Processing..." : `Pay ${selectedService.price}`}
                            </button>
                          </form>

                          <div className="summary-sidebar glass-card">
                            <h3>Summary</h3>
                            <div className="summary-item">
                              <Scissors size={16} />
                              <div><strong>Service</strong><p>{selectedService?.title}</p></div>
                            </div>
                            <div className="summary-item">
                              <User size={16} />
                              <div><strong>Pro</strong><p>{selectedProfessional?.name}</p></div>
                            </div>
                            <div className="summary-item">
                              <Calendar size={16} />
                              <div><strong>Date</strong><p>{selectedDateTime}</p></div>
                            </div>
                            <div className="summary-total">
                              <span>Total</span>
                              <strong>{selectedService?.price}</strong>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {bookingStep === 5 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="confirmation-view"
                      >
                        <div className="success-icon"><CheckCircle size={80} /></div>
                        <h2>Booking Confirmed!</h2>
                        <p>Your appointment ID is <strong>{bookingDetails?.id}</strong></p>
                        <div className="conf-details-card glass-card">
                          <p>We've sent the details to <strong>{customerInfo.email}</strong></p>
                          <div className="divider" />
                          <div className="conf-row"><span>Service:</span> <strong>{selectedService.title}</strong></div>
                          <div className="conf-row"><span>Professional:</span> <strong>{selectedProfessional.name}</strong></div>
                          <div className="conf-row"><span>Time:</span> <strong>{selectedDateTime}</strong></div>
                        </div>
                        <button className="home-btn" onClick={() => navigate('/')}>Return Home</button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="login-required-view">
                <Lock size={48} className="lock-icon" />
                <h2>Login Required</h2>
                <p>Please log in to your account to book a service.</p>
                <button className="login-btn-large" onClick={() => navigate('/login')}>Login Now</button>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const Lock = ({ size, className }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round" className={className}
  >
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

export default Bookings;
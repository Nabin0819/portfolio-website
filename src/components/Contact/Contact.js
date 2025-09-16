import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Replace with your EmailJS service ID, template ID, and public key
    emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      formData,
      'YOUR_PUBLIC_KEY'
    )
    .then(() => {
      setSubmitMessage('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    })
    .catch(() => {
      setSubmitMessage('Failed to send message. Please try again.');
    })
    .finally(() => {
      setIsSubmitting(false);
      setTimeout(() => setSubmitMessage(''), 5000);
    });
  };

  return (
    <motion.section 
      className="contact"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="contact__container">
        <h2 className="contact__title">Get In Touch</h2>
        <div className="contact__content">
          <div className="contact__info">
            <h3 className="contact__info-title">Contact Information</h3>
            <p className="contact__info-text">
              Feel free to reach out if you're looking for a developer, have a question, 
              or just want to connect.
            </p>
            <div className="contact__details">
              <p className="contact__detail">
                <strong>Email:</strong> lunaticmaharjan@gmail.com
              </p>
              <p className="contact__detail">
                <strong>Phone:</strong> (+977) 9841599354
              </p>
              <p className="contact__detail">
                <strong>Location:</strong> Kathamndu, Nepal
              </p>
            </div>
          </div>
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__form-group">
              <label htmlFor="name" className="contact__form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="contact__form-input"
                required
              />
            </div>
            <div className="contact__form-group">
              <label htmlFor="email" className="contact__form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="contact__form-input"
                required
              />
            </div>
            <div className="contact__form-group">
              <label htmlFor="message" className="contact__form-label">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="contact__form-textarea"
                rows="5"
                required
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="contact__form-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
            {submitMessage && (
              <p className={`contact__submit-message ${
                submitMessage.includes('successfully') ? 'success' : 'error'
              }`}>
                {submitMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
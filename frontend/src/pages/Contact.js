import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Phone, MapPin, Send, CheckCircle, Sparkles, 
  MessageSquare, Clock, Globe
} from 'lucide-react';
import { submitContact } from '../utils/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [aiReply, setAiReply] = useState('');

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'info@mastersolis.com',
      link: 'mailto:info@mastersolis.com',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: MapPin,
      title: 'Office',
      value: '123 Tech Street, Silicon Valley, CA 94025',
      link: 'https://maps.google.com',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: 'Mon-Fri: 9AM - 6PM PST',
      link: null,
      color: 'from-orange-500 to-red-500',
    },
  ];

  const faqs = [
    {
      question: 'What services do you offer?',
      answer: 'We offer web development, mobile apps, AI/ML solutions, cloud services, UI/UX design, and more.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on complexity, typically ranging from 4-16 weeks.',
    },
    {
      question: 'Do you work with startups?',
      answer: 'Yes! We love working with startups and offer flexible engagement models.',
    },
    {
      question: 'What is your pricing model?',
      answer: 'We offer both fixed-price and time & materials pricing based on your needs.',
    },
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setAiReply('');

    try {
      const response = await submitContact(formData);
      
      if (response.success) {
        setSubmitSuccess(true);
        setAiReply(response.ai_reply);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      }
    } catch (error) {
      console.error('Contact submission failed:', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Have a project in mind? We'd love to hear from you. Send us a message
            and we'll respond as soon as possible.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card text-center group"
            >
              <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-r ${info.color} flex items-center justify-center group-hover:animate-glow`}>
                <info.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold mb-2">{info.title}</h3>
              {info.link ? (
                <a
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                >
                  {info.value}
                </a>
              ) : (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {info.value}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="card">
              <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>

              {!submitSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows="5"
                      className="input-field resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>

                  <div className="glass-effect rounded-lg p-4 flex items-start space-x-3">
                    <Sparkles className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium mb-1">AI-Powered Response</p>
                      <p className="text-gray-600 dark:text-gray-400">
                        You'll receive an instant AI-generated acknowledgment along with
                        our commitment to respond within 24 hours.
                      </p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-12 h-12 text-white" />
                  </motion.div>

                  <h3 className="text-2xl font-bold mb-4">Message Sent!</h3>
                  
                  {aiReply && (
                    <div className="glass-effect rounded-lg p-6 mb-6 text-left">
                      <div className="flex items-start space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold mb-1">AI Assistant</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Just now
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {aiReply}
                      </p>
                    </div>
                  )}

                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    We've received your message and will get back to you within 24 hours.
                  </p>

                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="btn-primary"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* FAQ & Additional Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Map Placeholder */}
            <div className="card overflow-hidden">
              <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 h-64 flex items-center justify-center">
                <div className="text-center">
                  <Globe className="w-16 h-16 mx-auto mb-4 text-blue-500" />
                  <p className="text-lg font-semibold">Our Global Presence</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Offices in San Francisco, New York, and London
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="card">
              <h3 className="text-2xl font-bold mb-6 flex items-center space-x-2">
                <MessageSquare className="w-6 h-6 text-blue-500" />
                <span>Frequently Asked Questions</span>
              </h3>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-effect rounded-lg p-4"
                  >
                    <h4 className="font-semibold mb-2">{faq.question}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {faq.answer}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="card bg-gradient-to-r from-blue-500/10 to-purple-500/10">
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { label: 'Schedule a Call', href: '#' },
                  { label: 'View Our Portfolio', href: '#' },
                  { label: 'Read Case Studies', href: '#' },
                  { label: 'Join Our Team', href: '/careers' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    → {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 card text-center bg-gradient-to-r from-blue-500/10 to-purple-500/10"
        >
          <h2 className="text-3xl font-bold mb-4">
            Prefer to Talk Directly?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Schedule a free consultation call with our team to discuss your project in detail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+15551234567" className="btn-primary">
              Call Us Now
            </a>
            <a href="mailto:info@mastersolis.com" className="btn-secondary">
              Send Email
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;

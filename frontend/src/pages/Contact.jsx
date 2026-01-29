import { faFacebook, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import axios from 'axios';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitStatus('');

    try {
      const response = await axios.post('http://localhost:5000/api/contact', formData);
      
      if (response.data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1d3c85]">Contact Us</h1>
          <p className="text-blue-500 mt-2">We'd love to hear from you</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-[#1d3c85] p-6 rounded-xl shadow-lg">
            <h2 className="text-white font-semibold mb-4 text-center text-lg">
              Contact Form
            </h2>
            
            {/* Success/Error Messages */}
            {submitStatus === 'success' && (
              <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg">
                Message sent successfully! We'll get back to you soon.
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                Failed to send message. Please try again.
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 text-lg rounded-lg focus:outline-none bg-white text-black"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 text-lg rounded-lg focus:outline-none bg-white text-black"
                required
              />
              <textarea
                name="message"
                placeholder="Message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 text-lg rounded-lg focus:outline-none bg-white text-black"
                required
              ></textarea>
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Map */}
          <div>
            <h2 className="text-xl font-bold text-[#1d3c85] mb-4">Find Us Here</h2>
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27215.804998396268!2d72.6549!3d32.0836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39220384c6d3a1d7%3A0x6e9d5f7e80c4ff!2sUniversity%20of%20Sargodha!5e0!3m2!1sen!2s!4v1680000000000"
              width="100%"
              height="350"
              allowFullScreen=""
              loading="lazy"
              className="rounded-xl shadow-lg"
            ></iframe>
          </div>
        </div>

        {/* Contact Details */}
        <div className="bg-blue-600 text-white mt-12 p-6 rounded-xl shadow-lg">
          <h3 className="font-bold mb-3">Society Contact Details</h3>
          <p>
            <span className="font-semibold">Email:</span> sees@uos.edu
          </p>
          <p>
            <span className="font-semibold">Phone:</span> +92-312-8902341
          </p>
          <p>
            <span className="font-semibold">Address:</span> Department of
            Software Engineering, New Academic Block, University of Sargodha
          </p>
          <div className="flex gap-4 mt-4">
            <FontAwesomeIcon
              icon={faFacebook}
              size="lg"
              className="text-white group-hover:text-blue-400 transition-colors group-hover:scale-110 transform duration-300"
            />
            <a href="#" className="text-white hover:text-blue-400 transition-colors">Facebook</a>
            <FontAwesomeIcon
              icon={faInstagram}
              size="lg"
              className="text-white group-hover:text-pink-400 transition-colors group-hover:scale-110 transform duration-300"
            />
            <a href="#" className="text-white hover:text-pink-400 transition-colors">Instagram</a>
            <FontAwesomeIcon
              icon={faLinkedin}
              size="lg"
              className="text-white group-hover:text-blue-300 transition-colors group-hover:scale-110 transform duration-300"
            />
            <a href="#" className="text-white hover:text-blue-300 transition-colors">LinkedIn</a>
          </div>
        </div>
      </section>
    </div>
  );
}
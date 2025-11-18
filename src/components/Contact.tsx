import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState, useEffect, useRef, FormEvent } from 'react';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    message: ''
  });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setEmailError(null);

    try {
      // Prepare email content
      const subject = `New Event Inquiry - ${formData.eventType || 'General'}`;
      const body = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Event Type: ${formData.eventType}

Event Details:
${formData.message}

---
This message was sent from Chandraa Events website contact form.
      `.trim();

      // Create mailto link
      const mailtoLink = `mailto:chandraaevents1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      // Try different methods to open email client
      let emailOpened = false;
      
      // Method 1: Try window.open first
      try {
        const emailWindow = window.open(mailtoLink, '_blank');
        if (emailWindow) {
          emailOpened = true;
        }
      } catch (error) {
        console.log('Window.open method failed, trying location.href');
      }
      
      // Method 2: If window.open didn't work, try location.href
      if (!emailOpened) {
        try {
          window.location.href = mailtoLink;
          emailOpened = true;
        } catch (error) {
          console.log('Location.href method also failed');
        }
      }
      
      // Method 3: If still not working, provide manual instructions
      if (!emailOpened) {
        setEmailError(
          'Your browser blocked the email client. Please copy the information below and email us directly at chandraaevents1@gmail.com'
        );
        // Show manual email option
        const manualEmailSection = document.getElementById('manual-email-content');
        if (manualEmailSection) {
          manualEmailSection.innerHTML = `
            <strong>To: chandraaevents1@gmail.com</strong><br/>
            <strong>Subject: ${subject}</strong><br/><br/>
            ${body.replace(/\n/g, '<br/>')}
          `;
          manualEmailSection.style.display = 'block';
        }
      } else {
        // Show success message
        setShowSuccess(true);
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          eventType: '',
          message: ''
        });
      }
      
      // Reset messages after 8 seconds
      setTimeout(() => {
        setShowSuccess(false);
        setEmailError(null);
      }, 8000);
    } catch (error) {
      console.error('Error sending message:', error);
      setEmailError('Error preparing email. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Geometric Pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />

        {/* Floating Shapes */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-green-200/30 rounded-lg opacity-40 animate-pulse"></div>
        <div className="absolute bottom-32 left-32 w-24 h-24 border border-green-200/40 rounded-full opacity-30"></div>

        {/* Subtle Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl bg-green-500"></div>
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 rounded-full opacity-5 blur-3xl bg-green-600"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Let's start planning your perfect event together
          </p>
          {/* Animated Underline */}
          <div className="w-24 h-1 bg-gradient-to-r from-green-600 to-green-800 rounded-full mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 w-16 h-16 border-2 border-white rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 border-2 border-white rounded-lg"></div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-8">Contact Information</h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4 group cursor-pointer hover:translate-x-2 transition-transform duration-300">
                    <div className="bg-white/20 p-3 rounded-full group-hover:bg-white/30 transition-colors duration-300">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Phone</h4>
                      <p className="text-amber-100">+91 (999) 427-2027</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 group cursor-pointer hover:translate-x-2 transition-transform duration-300">
                    <div className="bg-white/20 p-3 rounded-full group-hover:bg-white/30 transition-colors duration-300">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Email</h4>
                      <p className="text-amber-100">chandraaevents1@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 group cursor-pointer hover:translate-x-2 transition-transform duration-300">
                    <div className="bg-white/20 p-3 rounded-full group-hover:bg-white/30 transition-colors duration-300">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Address</h4>
                      <p className="text-amber-100">11/15 Street , ShivanathaColony</p>
                      <p className="text-amber-100">Coimbatore, Tamilnadu</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/20">
                  <h4 className="font-semibold mb-4">Business Hours</h4>
                  <p className="text-amber-100">Monday - Friday: 9:00 AM - 7:00 PM</p>
                  <p className="text-amber-100">Saturday: 10:00 AM - 4:00 PM</p>
                  <p className="text-amber-100">Sunday: By Appointment</p>
                </div>

                {/* Direct Contact Buttons */}
                <div className="mt-8 space-y-3">
                  <a
                    href="tel:+919994272027"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition-colors duration-300 font-semibold hover:scale-105 transform transition-transform"
                  >
                    <Phone size={18} />
                    Call Now
                  </a>
                  
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
              {/* Form Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-white opacity-50"></div>
              <div className="relative z-10">
                {/* Success Message */}
                {showSuccess && (
                  <div className="mb-6 p-4 bg-green-100 border border-green-200 text-green-800 rounded-xl animate-fade-in">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <div>
                        <h4 className="font-semibold">Email Client Opened!</h4>
                        <p className="text-sm">Please check your email client and click send to complete your inquiry.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {emailError && (
                  <div className="mb-6 p-4 bg-amber-100 border border-amber-200 text-amber-800 rounded-xl animate-fade-in">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <div>
                        <h4 className="font-semibold">Email Client Blocked</h4>
                        <p className="text-sm">{emailError}</p>
                        <div id="manual-email-content" className="mt-3 p-3 bg-white rounded border text-xs hidden"></div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-6">
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Name"
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-700 focus:outline-none transition-colors duration-300 bg-white/80 backdrop-blur-sm"
                    />
                    <div className="h-1 bg-gradient-to-r from-green-600 to-green-800 rounded-full mt-1 scale-x-0 transition-transform duration-300 focus-within:scale-x-100"></div>
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Your Email"
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-700 focus:outline-none transition-colors duration-300 bg-white/80 backdrop-blur-sm"
                    />
                    <div className="h-1 bg-gradient-to-r from-green-600 to-green-800 rounded-full mt-1 scale-x-0 transition-transform duration-300 focus-within:scale-x-100"></div>
                  </div>

                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="Your Phone"
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-700 focus:outline-none transition-colors duration-300 bg-white/80 backdrop-blur-sm"
                    />
                    <div className="h-1 bg-gradient-to-r from-green-600 to-green-800 rounded-full mt-1 scale-x-0 transition-transform duration-300 focus-within:scale-x-100"></div>
                  </div>

                  <div className="relative">
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-700 focus:outline-none transition-colors duration-300 bg-white/80 backdrop-blur-sm appearance-none"
                    >
                      <option value="">Select Event Type</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="wedding">Wedding Event</option>
                      <option value="exhibition">Exhibition</option>
                      <option value="conference">Conference</option>
                      <option value="other">Other</option>
                    </select>
                    <div className="h-1 bg-gradient-to-r from-green-600 to-green-800 rounded-full mt-1 scale-x-0 transition-transform duration-300 focus-within:scale-x-100"></div>
                  </div>

                  <div className="relative">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Tell us about your event"
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-green-800 focus:outline-none transition-colors duration-300 bg-white/80 backdrop-blur-sm resize-none"
                    />
                    <div className="h-1 bg-gradient-to-r from-green-600 to-green-800 rounded-full mt-1 scale-x-0 transition-transform duration-300 focus-within:scale-x-100"></div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-green-800 to-green-700 text-white py-4 rounded-xl font-semibold hover:from-green-800 hover:to-green-700 transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    
                    {isSubmitting ? (
                      <div className="flex items-center justify-center relative z-10">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Opening Email Client...
                      </div>
                    ) : (
                      <span className="relative z-10 flex items-center justify-center space-x-2">
                        <span>Send Message</span>
                        <Send size={20} />
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
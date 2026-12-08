import React, { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PhoneInput, { fullPhoneNumber } from '../components/PhoneInput';
import { defaultCountryIso, detectCountryIso, countryNameFor } from '../data/countryCodes';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    countryIso: defaultCountryIso,
    phone: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Country detected from the visitor's location, and whether they changed it by hand
  const detectedIsoRef = useRef(defaultCountryIso);
  const countryTouchedRef = useRef(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleCountryChange = (iso) => {
    countryTouchedRef.current = true;
    setFormData((prev) => ({ ...prev, countryIso: iso }));
  };

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let cancelled = false;
    detectCountryIso().then((iso) => {
      if (cancelled) return;
      detectedIsoRef.current = iso;
      // Do not override if the user already picked a country themselves
      if (!countryTouchedRef.current) {
        setFormData((prev) => ({ ...prev, countryIso: iso }));
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const submissionData = {
        name: formData.name,
        phone: fullPhoneNumber(formData.countryIso, formData.phone),
        country: countryNameFor(formData.countryIso),
        source: window.location.hostname,
        form_type: 'contact_page_form',
        page_location: window.location.href
      };

      const response = await fetch('https://phpstack-1388111-5866395.cloudwaysapps.com/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setIsSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        countryTouchedRef.current = false;
        setFormData({
          name: '',
          countryIso: detectedIsoRef.current,
          phone: ''
        });
      }, 3000);
    } catch (err) {
      console.error('Form submission error:', err);
      setError('Failed to submit form. Please try again or call us directly.');
    } finally {
      setIsLoading(false);
    }
  };

  const productOptions = [
    'Telescopic Conveyor',
    'Mobile Conveyor',
    'Truck Loader',
    'Bag Stacker Conveyor',
    'Multi Utility Conveyor',
    'Incline Decline Conveyor',
    'Vertical Conveyor',
    'Screw Conveyor',
    'Other'
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-bg2 via-bg2 to-bg2 pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Get Your <span className="text-[#E93535]">Quote</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your material handling operations? Contact our experts for a customized conveyor solution.
          </p>
        </div>
      </section>

      {/* Facility Image */}
      <section className="bg-bg2 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src="/contact_us.jpg"
            alt="Vivian Conveyors manufacturing facility in Bhugaon, Pune"
            className="w-full h-auto rounded-xl"
          />
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Contact Form */}
            <div className="bg-card rounded-xl p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">Request a Quote</h2>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-2">Thank You!</h3>
                  <p className="text-muted-foreground">Your quote request has been submitted. We'll get back to you within 24 hours.</p>
                </div>
              ) : error ? (
                <div className="text-center py-12">
                  <div className="bg-red-500 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Error</h3>
                  <p className="text-muted-foreground mb-4">{error}</p>
                  <button
                    onClick={() => setError(null)}
                    className="text-[#E93535] hover:text-[#E93535]/80 font-medium"
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-foreground font-medium mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:border-[#E93535] transition-colors"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-foreground font-medium mb-2">Phone *</label>
                    <PhoneInput
                      countryIso={formData.countryIso}
                      value={formData.phone}
                      onCountryChange={handleCountryChange}
                      onPhoneChange={(phone) => setFormData({ ...formData, phone })}
                      required
                      placeholder="98765 43210"
                      selectClassName="px-3 py-3 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:border-[#E93535] transition-colors"
                      inputClassName="flex-1 min-w-0 px-4 py-3 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:border-[#E93535] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#E93535] hover:bg-[#E93535] text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Quote Request
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Get in Touch</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Our team of conveyor experts is ready to help you find the perfect material handling solution for your business.
                  We provide free consultations and detailed quotes within 24 hours.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-6">
                <div className="bg-card rounded-xl p-6 flex items-start">
                  <div className="bg-[#E93535] p-3 rounded-lg mr-4">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-semibold text-lg mb-1">Call Us</h3>
                    <p className="text-secondary">+91 9011663322</p>
                    <p className="text-secondary">+91 9822663322</p>
                    <p className="text-muted-foreground text-sm mt-1">Mon-Sat: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="bg-card rounded-xl p-6 flex items-start">
                  <div className="bg-[#E93535] p-3 rounded-lg mr-4">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-semibold text-lg mb-1">Email Us</h3>
                    <p className="text-secondary">momama@vivianindia.com</p>
                    <p className="text-secondary">akshay@vivianindia.com</p>
                    <p className="text-muted-foreground text-sm mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="bg-card rounded-xl p-6 flex items-start">
                  <div className="bg-[#E93535] p-3 rounded-lg mr-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-semibold text-lg mb-1">Visit Us</h3>
                    <p className="text-secondary">Vivian House, Plot No. A9, Survey 261</p>
                    <p className="text-secondary">Golden Horizon, Pirangut Road, Bhugaon</p>
                    <p className="text-secondary">PUNE 412115 (Mah) INDIA</p>
                  </div>
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="bg-card rounded-xl p-6">
                <h3 className="text-foreground font-semibold text-xl mb-4">Why Choose Vivian Conveyors?</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-[#E93535] mr-3 mt-0.5 flex-shrink-0" />
                    <span>25+ years of industry experience</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-[#E93535] mr-3 mt-0.5 flex-shrink-0" />
                    <span>Custom solutions for every industry</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-[#E93535] mr-3 mt-0.5 flex-shrink-0" />
                    <span>Pan-India installation & support</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-[#E93535] mr-3 mt-0.5 flex-shrink-0" />
                    <span>Competitive pricing & quality assurance</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
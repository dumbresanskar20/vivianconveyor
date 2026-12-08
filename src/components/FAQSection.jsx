import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Phone, Mail, MapPin } from 'lucide-react';
import CTASection from './CtaSection';

const FAQSection = ({
  title = "Frequently Asked Questions",
  subtitle = "Common questions about our conveyor systems.",
  faqs = [],
  ctaSection = {
    title: "Ready to Optimize Your Material Handling?",
    subtitle: "Get a custom quote for your conveyor requirements today.",
    primaryButton: "Request Quote",
    secondaryButton: "Schedule Consultation"
  },
  contactInfo = {
    phone: "+91 98765 43210",
    email: "info@vivianconveyors.com",
    location: "Mumbai, India"
  },
  background = 'dark',
  className = ''
}) => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const backgrounds = {
    dark: 'bg-bg1',
    darker: 'bg-bg1',
    default: 'bg-bg1'
  };

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className={`py-16 ${backgrounds[background]} ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            {title}
          </h2>
          <p className="text-lg text-secondary/75">
            {subtitle}
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-16">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-bg2 border border-bg3 rounded-lg overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-bg3 transition-colors duration-200"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-secondary font-medium pr-4">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 text-secondary/75">
                  {openFAQ === index ? (
                    <ChevronUp size={20} />
                  ) : (
                    <ChevronDown size={20} />
                  )}
                </span>
              </button>
              
              {openFAQ === index && (
                <div className="px-6 pb-4 border-t border-bg3">
                  <p className="text-secondary/75 leading-relaxed pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action Section */}
        <CTASection 
          ctaSection={ctaSection}
        />
          {/* Contact Information */}
          {/* <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-secondary/75 text-sm">
            {contactInfo.phone && (
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>{contactInfo.phone}</span>
              </div>
            )}
            {contactInfo.email && (
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>{contactInfo.email}</span>
              </div>
            )}
            {contactInfo.location && (
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>{contactInfo.location}</span>
              </div>
            )}
          </div> */}
        </div>
      
    </section>
  );
};

export default FAQSection;

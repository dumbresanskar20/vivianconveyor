import React, { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import PhoneInput, { fullPhoneNumber } from '../components/PhoneInput';
import {
  defaultCountryIso,
  detectCountryIso
} from '../data/countryCodes';

const BlogCTA = () => {
  const [formData, setFormData] = useState({
    name: '',
    countryIso: defaultCountryIso,
    phone: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Country detected from visitor location
  const detectedIsoRef = useRef(defaultCountryIso);
  const countryTouchedRef = useRef(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone') {
      const phoneRegex = /^[0-9+\-\s()]*$/;
      if (!phoneRegex.test(value)) {
        return;
      }
    }

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleCountryChange = (iso) => {
    countryTouchedRef.current = true;

    setFormData((prev) => ({
      ...prev,
      countryIso: iso
    }));
  };

  useEffect(() => {
    let cancelled = false;

    detectCountryIso().then((iso) => {
      if (cancelled) return;

      detectedIsoRef.current = iso;

      if (!countryTouchedRef.current) {
        setFormData((prev) => ({
          ...prev,
          countryIso: iso
        }));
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
        ...formData,
        phone: fullPhoneNumber(
          formData.countryIso,
          formData.phone
        ),
        source: window.location.hostname,
        form_type: 'blog_cta_form',
        page_location: window.location.href
      };
      console.log('submissionData', submissionData)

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

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          countryIso: detectedIsoRef.current,
          phone: ''
        });
        countryTouchedRef.current = false;
      }, 3000);
    } catch (err) {
      console.error('Form submission error:', err);
      setError('Failed to submit form. Please try again or call us directly.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @keyframes slowBounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
      <section className="bg-bg2 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-bg3 rounded-xl p-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Looking for Conveyor Solutions?
              </h3>
              <p className="text-muted-foreground">
                Get a free quote from our experts within 30 minutes
              </p>
            </div>

            <div className="bg-card/40 backdrop-blur-lg rounded-2xl p-6 border border-border/30 shadow-lg">
              {isSubmitted ? (
                <div className="text-center py-6">
                  <div className="bg-green-500 rounded-full p-3 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h5 className="text-foreground font-semibold text-lg mb-2">Thank You!</h5>
                  <p className="text-foreground/80 text-sm">We'll call you within 30 minutes</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3 items-stretch">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    required
                    className="flex-1 px-4 py-3 bg-input/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E93535] focus:border-transparent transition-all duration-300"
                  />
                  <PhoneInput
                    countryIso={formData.countryIso}
                    value={formData.phone}
                    onCountryChange={handleCountryChange}
                    onPhoneChange={(phone) =>
                      setFormData((prev) => ({
                        ...prev,
                        phone
                      }))
                    }
                    required
                    placeholder="98765 43210"
                    selectClassName="flex-1 px-4 py-3 bg-input/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E93535] focus:border-transparent transition-all duration-300"
                    inputClassName="flex-1 px-4 py-3 bg-input/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E93535] focus:border-transparent transition-all duration-300"
                  />
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isLoading}
                    className="md:w-auto px-8 h-[52px] rounded-lg bg-[#E93535] hover:bg-[#E93535]/90 text-[#E93535]-foreground disabled:opacity-50 whitespace-nowrap hover:animate-none"
                    style={{
                      animation: isLoading ? 'none' : 'slowBounce 1s ease-in-out infinite'
                    }}
                  >
                    {isLoading ? 'Submitting...' : 'Get Quote'}
                  </Button>
                  {error && (
                    <p className="text-red-500 text-sm text-center w-full">{error}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogCTA;

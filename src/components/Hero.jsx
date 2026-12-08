import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Download  } from "lucide-react";
import heroImage from "@/assets/hero-conveyor.jpg";
import PhoneInput, { fullPhoneNumber } from "@/components/PhoneInput";
import { defaultCountryIso, detectCountryIso, countryNameFor } from "@/data/countryCodes";
const Hero = () => {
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
        form_type: 'homepage_hero_form',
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

  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Industrial conveyor system" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/50 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block text-foreground/80 text-2xl md:text-3xl font-medium mb-2">
                  THE FUTURE OF MATERIAL HANDLING IS <span className="md:block md:text-center">AT</span>
                </span>
                <span className="font-bold text-[#E93535]">vivian</span>{' '}
                <span className="text-foreground font-normal">conveyors</span>
              </h1>

              <p className="text-lg md:text-xl text-foreground/90 max-w-xl leading-relaxed">
                We have been very successful in different market segments. Implementing material handling
                automation within distribution centres, warehouses, factories, ports, processing plants, and food
                industries requires expertise and system integration.
              </p>
            </div>


            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => window.open('/contact', '_blank')} size="xl" type="button" className="group min-w-[180px] w-auto flex items-center justify-center hover:border-white border-2 transition-transform duration-300 px-8 py-4 bg-[#E93535] hover:bg-[#E93535]/90">
                <ArrowRight className="mr-3 group-hover:translate-x-1 transition-transform duration-300" size={20} />
                <span className="text-lg font-semibold">Get Quote</span>
              </Button>
              <Button onClick={() => window.open('https://vivianconveyors.in/wp-content/uploads/2022/02/Brochure-New-1-2.pdf', '_blank')} variant="hero" size="xl" className="group min-w-[200px] w-auto flex items-center justify-center px-8 py-4">
                <Download className="mr-3 group-hover:scale-110 transition-transform duration-300" size={20} />
                <span className="text-lg font-semibold flex items-center">
                  Brochure
                </span>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border/30">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E93535]">25+</div>
                <div className="text-sm text-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E93535]">10000+</div>
                <div className="text-sm text-foreground">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E93535]">15+</div>
                <div className="text-sm text-foreground">Countries Served</div>
              </div>
            </div>
          </div>

          {/* Right Content - Contact Form */}
          <div className="lg:ml-auto">
            <div className="bg-card/40 backdrop-blur-lg rounded-2xl p-8 border border-border/30 shadow-elegant">
              <h3 className="text-2xl font-bold text-foreground mb-6">CONTACT US</h3>

              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="bg-green-500 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-white font-semibold text-xl mb-2">Thank You!</h4>
                  <p className="text-foreground/80">We'll call you within 30 minutes</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 bg-input/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E93535] focus:border-transparent transition-all duration-300"
                  />
                  <PhoneInput
                    countryIso={formData.countryIso}
                    value={formData.phone}
                    onCountryChange={handleCountryChange}
                    onPhoneChange={(phone) => setFormData({ ...formData, phone })}
                    required
                    placeholder="Your Phone"
                    selectClassName="px-3 py-3 bg-input/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-[#E93535] focus:border-transparent transition-all duration-300"
                    inputClassName="flex-1 min-w-0 px-4 py-3 bg-input/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E93535] focus:border-transparent transition-all duration-300"
                  />
                  
                  <Button
                    type="submit"
                    size="xl"
                    disabled={isLoading}
                    className="w-full rounded-lg bg-[#E93535] hover:bg-[#E93535]/90 text-[#E93535]-foreground disabled:opacity-50"
                  >
                    {isLoading ? 'Submitting...' : 'Get Quote'}
                  </Button>
                  {error && (
                    <p className="text-red-500 text-sm text-center">{error}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#E93535]/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[#E93535] rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>;
};
export default Hero;
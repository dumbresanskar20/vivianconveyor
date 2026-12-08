import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Send } from 'lucide-react';
import { Download } from 'lucide-react';
import VideoPreview from './VideoPreview';
import { useLocation } from 'react-router-dom';
import productVideos from '../config/product_videos.json';
import PhoneInput, { fullPhoneNumber } from '../components/PhoneInput';
import {
  defaultCountryIso,
  detectCountryIso
} from '../data/countryCodes';

const ProductHero = ({
  tag = 'Premium Product',
  title,
  subtitle,
  description,
  backgroundImage,
  onQuote,
  brochure,
  onDemo,
  heroVideo
}) => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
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

    // Validate phone number - only allow digits, +, -, spaces, and parentheses
    if (name === 'phone') {
      const phoneRegex = /^[0-9+\-\s()]*$/;
      if (!phoneRegex.test(value)) {
        return; // Don't update if invalid characters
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
        form_type: 'product_hero_form',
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

      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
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

  // Determine which video to use
  let videoToUse = heroVideo;

  // If no heroVideo provided, try to get first video from JSON
  if (!videoToUse) {
    const pathname = location.pathname.endsWith('/')
      ? location.pathname
      : `${location.pathname}/`;

    const videosForRoute = productVideos[pathname];
    if (videosForRoute && videosForRoute.length > 0) {
      videoToUse = videosForRoute[0];
    }
  }
  // Helper function to get the correct image URL
  const getImageUrl = (image) => {
    if (!image) return null;

    // If it's already a full URL (starts with http/https), return as is
    if (image.startsWith('http://') || image.startsWith('https://')) {
      return image;
    }

    // If it's a relative path or imported asset, handle accordingly
    // For imported assets, they should already be processed by the bundler
    return image;
  };

  const imageUrl = getImageUrl(backgroundImage);

  return (
    <section
      className="py-20 bg-bg2 text-secondary relative"
      style={imageUrl ? {
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      } : {}}
    >
      {imageUrl && (
        <div className="absolute inset-0 bg-black bg-opacity-80"></div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-end">
          {/* Left: Info or Video */}
          <div>
            {videoToUse ? (
              <div className="space-y-3">
                <div className="mb-2 pt-4">
                  <span className={`inline-block font-semibold px-8 py-2 rounded-full text-lg shadow ${imageUrl ? 'bg-white/20 text-white backdrop-blur-sm' : 'bg-accent text-[#E93535]'}`}>
                    {tag}
                  </span>
                </div>
                <h1 className={`text-3xl md:text-5xl font-extrabold leading-tight mb-3 mt-0 ${imageUrl ? 'text-white' : 'text-foreground'}`}>
                  {title}
                  {subtitle && (
                    <>
                      <br />
                      <span className={imageUrl ? 'text-white' : 'text-[#E93535]'}>{subtitle}</span>
                    </>
                  )}
                </h1>
                {/* <p className={`text-lg lg:text-xl ${imageUrl ? 'text-white/90' : 'text-secondary'} mb-6 max-w-xl`}>
                {description}
              </p> */}
                <div className="relative h-80 rounded-lg overflow-hidden border border-border hover:border-[#E93535] transition-colors duration-300 shadow-xl">
                  <VideoPreview
                    video={videoToUse}
                    image="/api/placeholder/800/450"
                    alt={`${title} - Product Video`}
                    className="w-full h-full object-cover"
                    videoStart={0}
                    videoEnd={3}
                  />
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <span className={`inline-block font-semibold px-8 py-2 rounded-full text-lg mb-2 shadow ${imageUrl ? 'bg-white/20 text-white backdrop-blur-sm' : 'bg-accent text-[#E93535]'}`}>
                    {tag}
                  </span>
                </div>
                <h1 className={`text-2xl md:text-5xl font-extrabold leading-tight mb-2 ${imageUrl ? 'text-white' : 'text-accent text-[#E93535]'}`}>
                  {title}
                  {subtitle && (
                    <>
                      <br />
                      <span className={imageUrl ? 'text-white' : 'text-[#E93535]'}>{subtitle}</span>
                    </>
                  )}
                </h1>
                <p className={`text-xl lg:text-2xl ${imageUrl ? 'text-white' : 'text-secondary'} mb-8 mt-4 max-w-xl`}>
                  {description}
                </p>
                <div className="flex gap-4">
                  <Button size="lg" className="bg-[#E93535] hover:bg-[#E93535]/90 px-8 py-3 rounded-lg font-semibold">
                    {/* //increase text size */}
                    <p className="text-lg">Get Quote</p>
                  </Button>
                  {brochure && <Button onClick={() => window.open(brochure, '_blank')} variant="outline" size="lg" className="bg-bg2 border border-[#E93535] text-secondary hover:bg-bg2 hover:text-secondary px-8 py-3 rounded-lg font-semibold">
                    Brochure
                    <Download className="ml-2" />
                  </Button>}
                </div>
              </>
            )}
          </div>
          {/* Right: Quote Form */}
          <div className="md:self-end">
            <div className="w-full max-w-md mx-auto md:h-80 md:flex md:flex-col md:gap-4">
              <div className="bg-bg2 rounded-2xl p-6 shadow-lg border border-bg3 flex-1 flex flex-col justify-between">
                <h2 className="text-2xl font-bold mb-4 text-secondary">Get Instant Quote</h2>
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <div className="bg-green-500 rounded-full p-3 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h4 className="text-secondary font-semibold text-lg mb-2">Thank You!</h4>
                    <p className="text-secondary/80 text-sm">We'll call you within 30 minutes</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      required
                      className="bg-bg3 border-none text-secondary placeholder:text-secondary/60"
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
                      selectClassName="bg-bg3 rounded-md py-2 px-3 border-none text-secondary"
                      inputClassName="bg-bg3 rounded-md py-2 px-3 border-none text-secondary placeholder:text-secondary/60 w-full"
                    />
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-[#E93535] hover:bg-[#E93535]/90 flex items-center justify-center gap-2 text-[#E93535]-foreground font-semibold py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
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
                          <Send size={20} /> Send Inquiry
                        </>
                      )}
                    </Button>
                    {error && (
                      <p className="text-red-500 text-sm text-center">{error}</p>
                    )}
                  </form>
                )}
              </div>
              {brochure && (
                <Button onClick={() => window.open(brochure, '_blank')} variant="outline" size="lg" className="w-full bg-bg2 border border-[#E93535] text-secondary hover:bg-bg2 hover:text-secondary px-8 py-3 rounded-lg font-semibold">
                  Download Brochure
                  <Download className="ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Description Below Video and Form - Only shown when video is present */}
        {videoToUse && (
          <div className="mt-8 max-w-4xl mx-auto">
            <p className={`text-lg lg:text-xl text-justify ${imageUrl ? 'text-white/90' : 'text-secondary'}`}>
              {description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductHero;

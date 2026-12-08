import React, { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import PhoneInput, { fullPhoneNumber } from '../components/PhoneInput';
import {
    defaultCountryIso,
    detectCountryIso
} from '../data/countryCodes';

// Contact Form Modal Component
const ContactFormModal = ({ isOpen, onClose }) => {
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
                      form_type: 'video_close_form',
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
        setFormData({ name: '', countryIso: detectedIsoRef.current, phone: '' });
          countryTouchedRef.current = false;
        onClose();
      }, 2000);
    } catch (err) {
      console.error('Form submission error:', err);
      setError('Failed to submit form. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ zIndex: 10001, background: 'rgba(0,0,0,0.7)' }}
    >
      <div className="relative bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors text-2xl"
        >
          &times;
        </button>

        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Interested in Our Conveyors?
          </h3>
          <p className="text-gray-600">
            Get a free quote from our experts within 30 minutes
          </p>
        </div>

        {isSubmitted ? (
          <div className="text-center py-6">
            <div className="bg-green-500 rounded-full p-3 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h5 className="text-gray-900 font-semibold text-lg mb-2">Thank You!</h5>
            <p className="text-gray-600 text-sm">We'll call you within 30 minutes</p>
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
              className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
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
              selectClassName="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
              inputClassName="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
            />
            <Button
              type="submit"
              size="lg"
              disabled={isLoading}
              className="w-full h-[52px] rounded-lg bg-red-500 hover:bg-red-600 text-white disabled:opacity-50"
            >
              {isLoading ? 'Submitting...' : 'Get Quote'}
            </Button>
            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}
          </form>
        )}

        {/* <p className="text-center text-gray-500 text-xs mt-4">
          Or call us directly: <a href="tel:+919876543210" className="text-red-500 hover:underline">+91 98765 43210</a>
        </p> */}
      </div>
    </div>,
    document.body
  );
};

/**
 * VideoPreview component: shows image by default, video on hover (autoplay, muted, loop, playsinline)
 * Props:
 *   video: video src url
 *   image: image src url (poster)
 *   alt: alt text for image
 *   className: css classes for both elements
 */
export default function VideoPreview({ video, image, alt, className, videoStart, videoEnd }) {
  const videoRef = useRef(null);
  const modalVideoRef = useRef(null);
  const [isFullVideo, setIsFullVideo] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);

  // Use custom start/end if provided, else default to 0-3s
  const startAt = typeof videoStart === 'number' ? videoStart : 0;
  const endAt = typeof videoEnd === 'number' ? videoEnd : (startAt + 3);

  function handleLoadedMetadata() {
    if (videoRef.current) {
      videoRef.current.currentTime = startAt;
    }
  }

  function handleTimeUpdate() {
    if (!isFullVideo && videoRef.current && videoRef.current.currentTime >= endAt) {
      videoRef.current.currentTime = startAt;
      videoRef.current.play();
    }
  }

  function handleVideoClick() {
    console.log("handleVideoClick");
    setIsModalOpen(true);
    setIsFullVideo(true);
    // Pause preview video when opening modal
    if (videoRef.current) {
      videoRef.current.pause();
    }
    // Play modal video after open (handled in useEffect)
  }

  // Effect to handle modal opening (removed fullscreen request)
  useEffect(() => {
    if (isModalOpen && modalVideoRef.current) {
      // Just play the video without requesting fullscreen
      const timer = setTimeout(() => {
        if (modalVideoRef.current) {
          modalVideoRef.current.play();
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [isModalOpen]);

  function handleCloseModal() {
    setIsModalOpen(false);
    setIsFullVideo(false);
    // Pause modal video if open
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
      modalVideoRef.current.currentTime = 0;
    }
    // Show contact form after closing video
    setShowContactForm(true);
  }

  function handleCloseContactForm() {
    setShowContactForm(false);
  }

  if (!video) {
    // No video, just show the image
    return (
      <img
        src={image}
        alt={alt}
        className={className}
        draggable={false}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
    );
  }

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        src={video}
        muted
        autoPlay
        loop={false} // we handle looping manually
        playsInline
        poster={image}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        className={className}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", cursor: 'pointer' }}
        onClick={handleVideoClick}
      />
      {!isFullVideo && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: 2,
            opacity: 0.7,
            width: 64,
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* SVG Play Button */}
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="32" fill="black" fillOpacity="0.4" />
            <polygon points="26,20 48,32 26,44" fill="white" />
          </svg>
        </div>
      )}
      {/* Modal for full video playback */}
      {isModalOpen && createPortal(
        <div
          className="video-modal-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.85)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
          }}
          onClick={handleCloseModal}
        >
          <div
            style={{
              position: 'relative',
              width: '90vw',
              maxWidth: 800,
              background: 'transparent',
              borderRadius: 8,
              boxShadow: '0 4px 32px rgba(0,0,0,0.5)',
              overflow: 'hidden',
              aspectRatio: '16/9',
              maxHeight: '90vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={e => e.stopPropagation()} // Prevent modal close when clicking inside
          >
            <button
              aria-label="Close"
              onClick={handleCloseModal}
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: 'rgba(0,0,0,0.6)',
                border: 'none',
                color: 'white',
                fontSize: 28,
                borderRadius: '50%',
                width: 40,
                height: 40,
                zIndex: 2,
                cursor: 'pointer',
              }}
            >
              &times;
            </button>
            <video
              ref={modalVideoRef}
              src={video}
              autoPlay
              controls
              controlsList="nodownload"
              style={{ width: '100%', height: '100%', objectFit: 'contain', background: 'black' }}
              playsInline
            />
          </div>
        </div>,
        document.body
      )}
      {/* Contact Form Modal - Shows after video close */}
      <ContactFormModal isOpen={showContactForm} onClose={handleCloseContactForm} />
    </div>
  );
}


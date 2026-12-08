import React, { useState, useEffect } from 'react';
import { Play, X } from 'lucide-react';
import { Button } from "@/components/ui/button";

// Contact Form Modal Component
const ContactFormModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const submissionData = {
        ...formData,
        source: window.location.hostname,
        form_type: 'video_close_form',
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
      
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', phone: '' });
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

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4">
      <div className="relative bg-card rounded-2xl p-8 max-w-md w-full border border-border shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={24} />
        </button>
        
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            Interested in Our Conveyors?
          </h3>
          <p className="text-muted-foreground">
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
            <h5 className="text-foreground font-semibold text-lg mb-2">Thank You!</h5>
            <p className="text-foreground/80 text-sm">We'll call you within 30 minutes</p>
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
              className="w-full px-4 py-3 bg-input/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300" 
            />
            <input 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Your Phone" 
              required
              className="w-full px-4 py-3 bg-input/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300" 
            />
            <Button 
              type="submit"
              size="lg" 
              disabled={isLoading}
              className="w-full h-[52px] rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
            >
              {isLoading ? 'Submitting...' : 'Get Quote'}
            </Button>
            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}
          </form>
        )}
        
        {/* <p className="text-center text-muted-foreground text-xs mt-4">
          Or call us directly: <a href="tel:+919876543210" className="text-primary hover:underline">+91 98765 43210</a>
        </p> */}
      </div>
    </div>
  );
};

const VideoCard = ({ video, index, onOpenModal }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [previewTimer, setPreviewTimer] = useState(null);

  const handlePlayPreview = () => {
    setIsPlaying(true);
    // Auto-stop preview after 3 seconds
    const timer = setTimeout(() => {
      setIsPlaying(false);
    }, 3000);
    setPreviewTimer(timer);
  };

  const handleStopPreview = () => {
    setIsPlaying(false);
    if (previewTimer) {
      clearTimeout(previewTimer);
      setPreviewTimer(null);
    }
  };

  useEffect(() => {
    return () => {
      if (previewTimer) {
        clearTimeout(previewTimer);
      }
    };
  }, [previewTimer]);

  // Extract video ID for direct video URLs or use provided ID
  const getVideoId = (url) => {
    if (!url) return null;
    if (url.includes('youtube.com/watch')) {
      return url.split('v=')[1]?.split('&')[0];
    }
    if (url.includes('youtu.be/')) {
      return url.split('youtu.be/')[1]?.split('?')[0];
    }
    // For direct video URLs, return null to show video element
    return null;
  };

  const videoId = getVideoId(video.url || video.src);
  const isYouTube = videoId !== null;

  return (
    <div 
      className="bg-card rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 group border border-border hover:border-primary"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Video Preview */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        {!isPlaying ? (
          // Video Thumbnail with Play Button
          <div className="relative w-full h-full">
            {isYouTube ? (
              <img 
                src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                alt={video.title || `Video ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
                }}
              />
            ) : (
              // For direct video files, show a dark placeholder
              <div className="w-full h-full bg-gray-600 flex items-center justify-center">
                <Play className="text-muted-foreground" size={48} />
              </div>
            )}
            
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30" />
            
            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button 
                onClick={handlePlayPreview}
                className="bg-primary/90 backdrop-blur-sm rounded-full p-4 hover:scale-110 transition-transform duration-300 group"
              >
                <Play className="text-foreground ml-1" size={32} fill="white" />
              </button>
            </div>

            {/* Preview on hover */}
            {isHovered && (
              <div className="absolute top-4 right-4">
                <button 
                  onClick={handlePlayPreview}
                  className="bg-card/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm text-foreground hover:bg-primary/80 transition-colors duration-300"
                >
                  Preview
                </button>
              </div>
            )}
          </div>
        ) : (
          // Embedded Video Player for Preview
          <div className="relative w-full h-full">
            {isYouTube ? (
              <iframe 
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&start=0`}
                title={video.title || `Video ${index + 1}`}
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={video.url || video.src}
                autoPlay
                muted
                className="w-full h-full object-cover"
              />
            )}
            
            {/* Close preview button */}
            <button 
              onClick={handleStopPreview}
              className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm text-foreground hover:bg-primary/80 transition-colors duration-300"
            >
              Close Preview
            </button>
          </div>
        )}
      </div>

      {/* Video Info */}
      <div className="p-4">
        <h3 className="text-foreground font-semibold mb-2 group-hover:text-primary transition-colors">
          {video.title || `Video ${index + 1}`}
        </h3>
        {video.description && (
          <p className="text-muted-foreground text-sm mb-3">{video.description}</p>
        )}
        {video.category && (
          <span className="inline-block bg-primary text-foreground text-xs px-2 py-1 rounded mb-3">
            {video.category}
          </span>
        )}
        
        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={() => onOpenModal(video.url || video.src)}
            className="flex-1 bg-primary hover:bg-primary text-foreground font-medium py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
          >
            <Play size={16} />
            <span>Watch Full Video</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const VideoSection = ({ 
  videos = [], 
  title = "Videos", 
  subtitle = "", 
  background = "default" 
}) => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showContactForm, setShowContactForm] = useState(false);

  const openVideoModal = (videoSrc) => {
    setSelectedVideo(videoSrc);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
    // Show contact form after video is closed
    setShowContactForm(true);
  };

  const closeContactForm = () => {
    setShowContactForm(false);
  };

  // Convert URLs to embeddable format for modal
  const getEmbedUrl = (url) => {
    if (url.includes('youtube.com/watch')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    }
    if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1]?.split('?')[0];
      return `https://player.vimeo.com/video/${videoId}?autoplay=1`;
    }
    return url; // Return original URL for direct video files
  };

  const backgroundClass = background === "darker" 
    ? "bg-background" 
    : background === "dark" 
    ? "bg-card" 
    : "bg-background";

  if (!videos || videos.length === 0) {
    return null;
  }

  return (
    <section className={`py-16 ${backgroundClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">{title}</h2>
          {subtitle && (
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{subtitle}</p>
          )}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <VideoCard 
              key={index}
              video={video}
              index={index}
              onOpenModal={openVideoModal}
            />
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-3xl">
            <button
              onClick={closeVideoModal}
              className="absolute -top-12 right-0 text-foreground hover:text-primary transition-colors"
            >
              <X size={32} />
            </button>
            <div className="bg-black rounded-lg overflow-hidden">
              {selectedVideo.includes('youtube.com') || selectedVideo.includes('youtu.be') || selectedVideo.includes('vimeo.com') ? (
                <iframe
                  src={getEmbedUrl(selectedVideo)}
                  className="w-full h-[50vh]"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <video
                  src={selectedVideo}
                  controls
                  autoPlay
                  className="w-full h-auto max-h-[50vh]"
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Contact Form Modal - Shows after video close */}
      <ContactFormModal isOpen={showContactForm} onClose={closeContactForm} />
    </section>
  );
};

export default VideoSection;

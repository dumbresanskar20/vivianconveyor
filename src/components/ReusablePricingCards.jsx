import React, { useState, useEffect } from 'react';
import { Play, X } from 'lucide-react';

const PricingCard = ({ data, index }) => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoRef, setVideoRef] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const openVideoModal = () => {
    if (data.video) {
      setSelectedVideo(data.video);
    }
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
  };

  // Handle video loop - restart after 3 seconds
  const handleVideoTimeUpdate = (e) => {
    if (e.target.currentTime >= 3) {
      e.target.currentTime = 0; // Reset to beginning
    }
  };

  // Extract video ID for YouTube videos
  const getVideoId = (url) => {
    if (!url) return null;
    if (url.includes('youtube.com/watch')) {
      return url.split('v=')[1]?.split('&')[0];
    }
    if (url.includes('youtu.be/')) {
      return url.split('youtu.be/')[1]?.split('?')[0];
    }
    return null;
  };

  const getEmbedUrl = (url) => {
    if (url.includes('youtube.com/watch')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    }
    return url;
  };

  const videoId = getVideoId(data.video);
  const isYouTube = videoId !== null;

  const onContactClick = () => {
    window.location.href = "/contact";
  };

  return (
    <>
      <div 
        className="bg-card rounded-xl p-8 border border-border hover:border-[#E93535] transition-all duration-300 hover:shadow-xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Header */}
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-foreground mb-2">{data.header}</h3>
        </div>

        {/* Media Section - Video or Image */}
        {(data.video || data.image) && (
          <div className="mb-6">
            {data.video ? (
              // Video Section - Autoplay 3 seconds on loop
              <div className="relative aspect-video overflow-hidden bg-muted rounded-lg cursor-pointer group" onClick={openVideoModal}>
                {isYouTube ? (
                  // YouTube videos show thumbnail with play overlay
                  <div className="relative w-full h-full">
                    <img 
                      src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                      alt={data.header}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
                      }}
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-[#E93535]/90 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                        <Play className="text-foreground ml-1" size={32} fill="white" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm text-foreground">
                      Click to Play
                    </div>
                  </div>
                ) : (
                  // Direct videos autoplay and loop 3 seconds
                  <div className="relative w-full h-full">
                    <video
                      src={data.video}
                      autoPlay
                      muted
                      loop={false}
                      className="w-full h-full object-cover"
                      onTimeUpdate={handleVideoTimeUpdate}
                      ref={setVideoRef}
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-all duration-300" />
                    <div className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Click for Full Video
                    </div>
                  </div>
                )}
              </div>
            ) : data.image ? (
              // Image Section
              <div className="relative aspect-video overflow-hidden bg-muted rounded-lg">
                <img 
                  src={data.image}
                  alt={data.header}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : null}
          </div>
        )}

        {/* Items List */}
        <div className="space-y-3 mb-8">
          {data.items.map((item, itemIndex) => (
            <div key={itemIndex} className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-[#E93535] rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-foreground text-sm leading-relaxed">{item}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">

          <button
            onClick={onContactClick}
            className="w-full bg-[#E93535] hover:bg-[#E93535] text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
          >
            Get Quote
          </button>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-3xl">
            <button
              onClick={closeVideoModal}
              className="absolute -top-12 right-0 text-foreground hover:text-[#E93535] transition-colors"
            >
              <X size={32} />
            </button>
            <div className="bg-black rounded-lg overflow-hidden">
              {selectedVideo.includes('youtube.com') || selectedVideo.includes('youtu.be') ? (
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
                  controlsList="nodownload"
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
    </>
  );
};

const ReusablePricingCards = ({ data, title, subtitle }) => {
  const newData = data.map((item) => {
    // Extract price using regex to find pattern like "4,15,000" or "6,75,000"
    const priceMatch = item.header.match(/(\d{1,2},\d{2},\d{3})/);
    const price = priceMatch ? priceMatch[1] : "0";
    // Convert price to number for sorting (remove commas)
    const priceNumber = parseInt(price.replace(/,/g, ''));
    return { ...item, price, priceNumber };
  }).sort((a, b) => a.priceNumber - b.priceNumber);

  return (
    <div className="py-20 bg-bg3">
      {/* Header */}
      {(title || subtitle) && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          {title && <h2 className="text-4xl font-bold text-foreground mb-4">{title}</h2>}
          {subtitle && <p className="text-xl text-foreground max-w-3xl mx-auto">{subtitle}</p>}
        </div>
      )}

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newData.map((item, index) => (
            <PricingCard key={index} data={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReusablePricingCards;

import React, { useState } from 'react';
import { Play, X } from 'lucide-react';

const SimplePricingGrid = ({ pricingData, title = "Pricing", subtitle = "Choose the perfect solution for your needs" }) => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const openVideoModal = (videoSrc) => {
    setSelectedVideo(videoSrc);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
  };

  const onContactClick = () => {
    window.location.href = "/#contact";
  };

  return (
    <div className="py-20 bg-background">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="text-4xl font-bold text-foreground mb-4">{title}</h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{subtitle}</p>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingData.map((item, index) => (
            <div key={index} className="bg-card rounded-xl p-8 border border-border hover:border-[#E93535] transition-all duration-300 hover:shadow-xl">
              {/* Header */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{item.header}</h3>
              </div>

              {/* Video Section */}
              {item.video && (
                <div className="mb-6">
                  <div 
                    className="relative bg-muted rounded-lg overflow-hidden cursor-pointer group"
                    onClick={() => openVideoModal(item.video)}
                  >
                    <div className="aspect-video bg-gray-600 flex items-center justify-center">
                      <div className="bg-[#E93535] rounded-full p-4 group-hover:bg-[#E93535] transition-colors">
                        <Play className="text-foreground" size={24} fill="white" />
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
                  </div>
                </div>
              )}

              {/* Items List */}
              <div className="space-y-3 mb-8">
                {item.items.map((listItem, itemIndex) => (
                  <div key={itemIndex} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#E93535] rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground text-sm leading-relaxed">{listItem}</span>
                  </div>
                ))}
              </div>

              {/* Contact Button */}
              <button
                onClick={onContactClick}
                className="w-full bg-[#E93535] hover:bg-[#E93535] text-foreground font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
              >
                Get Quote
              </button>
            </div>
          ))}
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
              <video
                src={selectedVideo}
                controls
                autoPlay
                className="w-full h-auto max-h-[50vh]"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SimplePricingGrid;

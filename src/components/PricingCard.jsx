import React from 'react';
import { Button } from "@/components/ui/button";
import { Play } from 'lucide-react';

const PricingCard = ({
  title,
  price,
  priceNote = "(Negotiable)",
  videoSrc,
  videoThumbnail,
  specifications = [],
  clientDescription = [],
  contactButtonText = "Contact Us",
  onContactClick,
  className = ""
}) => {
  return (
    <div className={`bg-background rounded-2xl border-2 border-border p-6 shadow-lg max-w-2xl ${className}`}>
      {/* Video Section */}
      <div className="relative mb-6">
        <div className="relative rounded-lg overflow-hidden bg-gray-100">
          {videoSrc ? (
            <video 
              className="w-full h-64 object-cover"
              poster={videoThumbnail}
              controls
              preload="metadata"
            >
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
              <Play className="w-16 h-16 text-muted-foreground" />
            </div>
          )}
        </div>
      </div>

      {/* Title and Price */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-foreground mb-2">
          {title}
        </h3>
        <div className="text-2xl font-bold text-foreground">
          {price} <span className="text-sm font-normal text-foreground">{priceNote}</span>
        </div>
      </div>

      {/* Contact Button */}
      <div className="text-center mb-6">
        <Button 
          onClick={onContactClick}
          className="bg-[#E93535] hover:bg-red-700 text-foreground px-8 py-2 rounded-lg font-semibold"
        >
          {contactButtonText}
        </Button>
      </div>

      {/* Specifications */}
      {specifications.length > 0 && (
        <div className="mb-6">
          <div className="space-y-2">
            {specifications.map((spec, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-3 h-3 bg-[#E93535] rounded-full mt-1.5 flex-shrink-0"></div>
                <div className="text-sm text-foreground">
                  <span className="font-semibold">{spec.label}:</span> {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Client Description */}
      {clientDescription.length > 0 && (
        <div>
          <div className="flex items-start gap-3 mb-2">
            <div className="w-3 h-3 bg-[#E93535] rounded-full mt-1.5 flex-shrink-0"></div>
            <div className="text-sm font-semibold text-foreground">Client description:</div>
          </div>
          <div className="ml-6 space-y-3">
            {clientDescription.map((desc, index) => (
              <div key={index} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingCard;

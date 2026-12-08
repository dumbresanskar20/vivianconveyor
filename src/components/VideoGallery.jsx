import React from 'react';
import VideoPreview from './VideoPreview';

const VideoGallery = ({ 
  videos = [], 
  title = "Product Videos",
  subtitle = "Watch our products in action across various applications",
  placeholderImage = "https://cdn-ildepmh.nitrocdn.com/urwRYULOIQxxJuPXPJHqahypnwpnhLsv/assets/images/optimized/rev-38a090e/https://vivianconveyors.in/wp-content/uploads/2024/01/telescopic-conveyor.jpeg",
  altPrefix = "Product Video",
  videoStart = 3,
  videoEnd = 8
}) => {
  if (!videos || videos.length === 0) return null;

  // Determine grid classes based on number of videos
  const getGridClasses = () => {
    if (videos.length === 1) {
      return 'flex justify-center';
    } else if (videos.length === 2) {
      return 'grid md:grid-cols-2 gap-6 max-w-4xl mx-auto';
    } else {
      return 'grid md:grid-cols-2 lg:grid-cols-3 gap-6';
    }
  };

  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6">{title}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>
        
        <div className={getGridClasses()}>
          {videos.map((videoUrl, index) => (
            <div 
              key={index} 
              className={`bg-card rounded-lg overflow-hidden border border-border hover:border-[#E93535] transition-colors duration-300 relative h-48 ${
                videos.length === 1 ? 'w-96' : ''
              }`}
            >
              <VideoPreview
                video={videoUrl}
                image={placeholderImage}
                alt={`${altPrefix} ${index + 1}`}
                className="w-full h-full object-cover"
                videoStart={videoStart}
                videoEnd={videoEnd}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;

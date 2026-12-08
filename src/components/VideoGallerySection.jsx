import React from 'react';
import VideoPreview from './VideoPreview';
import YouTubePreview from './YouTubePreview';

// Helper function to detect YouTube URLs
const isYouTubeUrl = (url) => {
  if (!url) return false;
  const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)/;
  return youtubeRegex.test(url);
};

const VideoGallerySection = ({ 
  title = "Product Videos", 
  subtitle = "Watch our products in action across various industrial applications",
  videos = [],
  thumbnailImage = "https://cdn-ildepmh.nitrocdn.com/urwRYULOIQxxJuPXPJHqahypnwpnhLsv/assets/images/optimized/rev-38a090e/https://vivianconveyors.in/wp-content/uploads/2024/01/telescopic-conveyor.jpeg",
  altPrefix = "Product Video",
  videoStart = 3,
  videoEnd = 8,
  background = "bg-bg3"
}) => {
  if (!videos || videos.length === 0) {
    return null;
  }

  return (
    <section className={`py-16 ${background}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6">{title}</h2>
          <p className="text-xl text-foreground max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Centered regardless of item count */}
        <div className="flex flex-wrap justify-center gap-6">
          {videos.map((video, index) => {
            // Handle both string URLs and video objects
            const videoUrl = typeof video === 'string' ? video : video.url;
            const videoTitle = typeof video === 'object' ? video.title : null;
            const videoDescription = typeof video === 'object' ? video.description : null;
            
            // Check if it's a YouTube video
            const isYouTube = isYouTubeUrl(videoUrl);
            
            return (
              <div
                key={index}
                className="w-[320px] sm:w-[360px] md:w-[380px] bg-card rounded-2xl overflow-hidden border border-border hover:border-[#E93535] transition-colors duration-300"
              >
                {/* 16:9 aspect ratio container */}
                <div className="relative aspect-video">
                  {isYouTube ? (
                    // YouTube video with modal
                    <YouTubePreview
                      videoUrl={videoUrl}
                      title={videoTitle || `${altPrefix} ${index + 1}`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    // Direct video file with VideoPreview
                    <VideoPreview
                      video={videoUrl}
                      image={thumbnailImage}
                      alt={videoTitle || `${altPrefix} ${index + 1}`}
                      className="absolute inset-0 w-full h-full object-cover"
                      videoStart={videoStart}
                      videoEnd={videoEnd}
                    />
                  )}
                </div>
                {/* Optional title and description */}
                {(videoTitle || videoDescription) && (
                  <div className="p-4">
                    {videoTitle && (
                      <h3 className="text-sm font-semibold text-foreground mb-1">{videoTitle}</h3>
                    )}
                    {videoDescription && (
                      <p className="text-xs text-muted-foreground">{videoDescription}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VideoGallerySection;

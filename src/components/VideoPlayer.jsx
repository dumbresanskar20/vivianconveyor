import React from 'react';

const VideoPlayer = ({ 
  src, 
  poster = "/placeholder.svg", 
  autoplay = true, 
  muted = true, 
  loop = false,
  controls = true,
  className = "w-full rounded-lg",
  isYouTube = false,
  title = "Video"
}) => {
  // Extract YouTube video ID from URL
  const getYouTubeVideoId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  // Check if URL is YouTube
  const isYouTubeUrl = (url) => {
    return url.includes('youtube.com') || url.includes('youtu.be');
  };

  // Auto-detect YouTube URLs if not explicitly specified
  const shouldUseYouTube = isYouTube || isYouTubeUrl(src);

  if (shouldUseYouTube) {
    const videoId = getYouTubeVideoId(src);
    if (!videoId) {
      return (
        <div className={`${className} bg-gray-800 flex items-center justify-center text-gray-400`}>
          <p>Invalid YouTube URL</p>
        </div>
      );
    }

    // YouTube embed parameters
    const autoplayParam = autoplay ? '1' : '0';
    const muteParam = muted ? '1' : '0';
    const loopParam = loop ? '1' : '0';
    const controlsParam = controls ? '1' : '0';
    
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=${autoplayParam}&mute=${muteParam}&loop=${loopParam}&controls=${controlsParam}&rel=0&modestbranding=1&playsinline=1`;

    return (
      <div className={className}>
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded-lg"
          style={{ aspectRatio: '16/9' }}
        />
      </div>
    );
  }

  // Regular video player
  return (
    <video
      src={src}
      poster={poster}
      autoPlay={autoplay}
      muted={muted}
      loop={loop}
      controls={controls}
      className={className}
      playsInline
    >
      Your browser does not support the video tag.
    </video>
  );
};

export default VideoPlayer;

import React, { useState } from "react";
import { createPortal } from "react-dom";

/**
 * YouTubePreview component: shows thumbnail with play button, opens modal on click
 * Props:
 *   videoUrl: YouTube URL (youtube.com or youtu.be format)
 *   title: video title for alt text
 *   className: css classes
 */

// Helper function to extract YouTube video ID
const getYouTubeVideoId = (url) => {
  if (!url) return null;
  const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(youtubeRegex);
  return match && match[1] ? match[1] : null;
};

export default function YouTubePreview({ videoUrl, title, className }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const videoId = getYouTubeVideoId(videoUrl);

  if (!videoId) {
    return null;
  }

  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  // Enhanced preview URL with all necessary parameters for autoplay
  const previewEmbedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&modestbranding=1&rel=0&showinfo=0&enablejsapi=1`;

  function handleClick() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <div className="relative w-full h-full">
      {/* YouTube video auto-playing continuously */}
      <div
        className="relative w-full h-full"
        style={{ position: "absolute", inset: 0 }}
      >
        <iframe
          src={previewEmbedUrl}
          title={title || "YouTube Video"}
          className={className}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none", pointerEvents: "none" }}
          allow="autoplay; encrypted-media; accelerometer; gyroscope; picture-in-picture"
          allowFullScreen
        />
        
        {/* Transparent clickable overlay */}
        <div
          onClick={handleClick}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            cursor: 'pointer',
            zIndex: 1,
          }}
        />
        
        {/* Play button overlay */}
        {!isModalOpen && (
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
      </div>

      {/* Modal for YouTube video playback */}
      {isModalOpen && createPortal(
        <div
          className="video-modal-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.95)',
            zIndex: 10000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
          }}
          onClick={handleCloseModal}
        >
          {/* Title overlay */}
          {title && (
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                color: '#ef4444',
                fontSize: '3rem',
                fontWeight: 'bold',
                lineHeight: 1.2,
                maxWidth: '80vw',
                zIndex: 1,
                pointerEvents: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              <div style={{ marginBottom: '1rem' }}>vivian conveyors</div>
              <div style={{ marginBottom: '1rem' }}>Presents</div>
              <div>{title}</div>
            </div>
          )}
          
          <div
            style={{
              position: 'relative',
              width: '90vw',
              maxWidth: 1200,
              background: 'transparent',
              borderRadius: 8,
              overflow: 'hidden',
              aspectRatio: '16/9',
              maxHeight: '90vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2,
            }}
            onClick={e => e.stopPropagation()}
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
                zIndex: 3,
                cursor: 'pointer',
              }}
            >
              &times;
            </button>
            <iframe
              src={embedUrl}
              title={title || "YouTube Video"}
              style={{ width: '100%', height: '100%', border: 'none', opacity: 0.3 }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

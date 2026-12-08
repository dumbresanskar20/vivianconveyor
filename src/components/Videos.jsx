import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, ExternalLink } from "lucide-react";
const Videos = () => {
  const videos = [{
    id: "7pBoAc2JDeQ",
    title: "Conveyor Belt System in Action",
    description: "Watch our advanced conveyor belt systems operating in real industrial environments with high efficiency and reliability."
  }, {
    id: "L0Sc13sHj1M",
    title: "Automated Material Handling",
    description: "See how our automated material handling solutions transform warehouse operations and improve productivity."
  }, {
    id: "qBGQjU01YwY",
    title: "Industrial Conveyor Installation",
    description: "Complete installation process of our industrial conveyor systems from setup to commissioning."
  }];
  return <section id="videos" className="py-24 bg-gradient-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground-light mb-6">
            See Our Systems in <span className="text-[#E93535]">Action</span>
          </h2>
          <p className="text-xl text-muted-foreground-light max-w-3xl mx-auto">
            Watch real-world applications of our conveyor systems and material handling solutions 
            across different industries and environments.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {videos.map((video, index) => <VideoCard key={index} video={video} />)}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-card-light/80 backdrop-blur-sm rounded-2xl p-8 border border-border-light">
            <h3 className="text-2xl font-bold text-foreground-light mb-4">Want to See More?</h3>
            <p className="text-muted-foreground-light mb-6 max-w-2xl mx-auto">
              Explore our complete video library showcasing installations, operations, 
              and success stories from clients worldwide.
            </p>
            <div className="flex justify-center">
              <Button variant="racing" size="lg" className="group flex items-center">
                <Play className="mr-2 group-hover:scale-110 transition-transform duration-300" size={20} />
                 <span className="mx-[5px]">View All Videos</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
const VideoCard = ({
  video
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const handlePlayPreview = () => {
    setIsPlaying(true);
  };
  const handleStopPreview = () => {
    setIsPlaying(false);
  };
  return <Card className="group bg-card-light backdrop-blur-sm border-border-light hover:border-[#E93535]/50 transition-all duration-500 hover:shadow-elegant overflow-hidden" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      {/* Video Preview */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        {!isPlaying ?
      // YouTube Thumbnail with Play Button
      <div className="relative w-full h-full">
            <img src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`} alt={video.title} className="w-full h-full object-cover" onError={e => {
          // Fallback to medium quality thumbnail if max res fails
          e.target.src = `https://img.youtube.com/vi/${video.id}/mqdefault.jpg`;
        }} />
            
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30" />
            
            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button onClick={handlePlayPreview} className="bg-[#E93535]/90 backdrop-blur-sm rounded-full p-4 shadow-glow hover:scale-110 transition-transform duration-300 group">
                <Play className="text-foreground ml-1" size={32} />
              </button>
            </div>

            {/* Preview on hover */}
            {isHovered && <div className="absolute top-4 right-4">
                <button onClick={handlePlayPreview} className="bg-secondary/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm text-foreground hover:bg-[#E93535]/80 transition-colors duration-300">
                  Preview
                </button>
              </div>}
          </div> :
      // Embedded YouTube Player
      <div className="relative w-full h-full">
            <iframe src={`https://www.youtube.com/embed/${video.id}?autoplay=1&mute=1&start=0`} title={video.title} className="w-full h-full" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            
            {/* Close preview button */}
            <button onClick={handleStopPreview} className="absolute top-4 right-4 bg-secondary/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm text-foreground hover:bg-[#E93535]/80 transition-colors duration-300">
              Close Preview
            </button>
          </div>}
      </div>

      {/* Video Content */}
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-foreground-light group-hover:text-[#E93535] transition-colors duration-300">
          {video.title}
        </h3>
        
        <p className="text-muted-foreground-light leading-relaxed">
          {video.description}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-4">
  <Button variant="racing" size="xl" className="flex items-center gap-2 flex-grow justify-center" onClick={() => window.open(`https://www.youtube.com/watch?v=${video.id}`, '_blank')}>
    <Play size={16} />
    <span>Watch Full Video</span>
  </Button>

  <Button variant="outline-light" size="sm" className="flex items-center justify-center text-foreground-light hover:text-[#E93535] hover:bg-[#E93535]/10 hover:border-[#E93535] w-10 h-10 p-0" onClick={() => window.open(`https://www.youtube.com/watch?v=${video.id}`, '_blank')}>
    <ExternalLink size={16} />
  </Button>
      </div>

      </div>
    </Card>;
};
export default Videos;
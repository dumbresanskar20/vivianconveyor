import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import VideoPreview from '../components/VideoPreview';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTASection from '../components/CtaSection';

const VideoGallery = () => {
  const { slug: rawSlug } = useParams();
  
  // Remove -videos suffix if present
  const slug = rawSlug?.replace(/-videos$/, '');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Video data mapped by slug
  const videoData = {
    'telescopic-conveyor': {
      title: 'Telescopic Conveyor Videos',
      description: 'Watch our telescopic conveyors in action for efficient truck loading and unloading operations.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/03/Telescopic-Conveyor-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-Vivian-Conveyors-India.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Gravity-Roller-Conveyors-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-4.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-5.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-Icecream-Crates.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Belt-Conveyor-for-Cement-Bags-Handling.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Telescopic-Conveyor01.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Telescopic-conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Telescopic-Conveyor-Box-Unloading.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Telescopic-Conveyor-Box-.mp4',
        "https://vivianconveyors.in/wp-content/uploads/2026/10/Telescopic-Conveyor-Box-Loading-1.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2026/10/Vivian-Telescopic-Conveyor-1.mp4",

      ],
    },
    'multiutility-conveyor': {
      title: 'Multi Utility Conveyor Videos',
      description: 'See our butterfly and multi-utility conveyors handling various materials efficiently.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/MultiUtility-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Multi-Utility-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Multi-Utility-Conveyor-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/05/WhatsApp-Video-2025-05-23-at-16.54.50.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/05/WhatsApp-Video-2025-05-23-at-16.54.51.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/06/WhatsApp-Video-2025-06-09-at-11.13.23.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Butterfly-Conveyor001.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Butterfly-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Butterfly-Conveyor-%EF%80%A2-Multi-Utility.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Butterfly-Conveyor-001-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Multi-Utility-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Multi-Utility-Conveyor-3.mp4',
      ],
    },
    'mobile-conveyor': {
      title: 'Mobile Conveyor Videos',
      description: 'Portable and mobile conveyor systems for flexible material handling solutions.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Mobile-Conveyor-3.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Mobile-Conveyor-2.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Mobile-Conveyor-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Mobile-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Mobile-Conveyor-Bag-Stacking-001.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Mobile-Conveyor-01.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Mobile-Conveyor-with-Butterfly-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Mobile-Conveyor01.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Mobile-Conveyor03.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Mobile-Conveyor-Bag-Turning.mp4',
        "https://vivianconveyors.in/wp-content/uploads/2026/10/WhatsApp-Video-2026-10-28-at-4.36.57-PM.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/WhatsApp-Video-2026-10-28-at-4.36.56-PM.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/WhatsApp-Video-2026-10-28-at-4.42.37-PM.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/WhatsApp-Video-2026-10-28-at-4.42.38-PM.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/WhatsApp-Video-2026-10-28-at-4.42.38-PM-1.mp4",
      ],
    },
    'wagon-loading-unloading': {
      title: 'Wagon Loading & Unloading Videos',
      description: 'Railway wagon loading and unloading conveyor systems for efficient freight handling.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Railway-Wagon-Loading-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-2.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-3.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Loose-Grain-Handling-Wagon-Unloading-.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Loose-Grain-Handling.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Rail-Wagon-Unloading-truck.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Wagon-Unloading-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Wagon-Unloading-Conveyor-3mp4.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Wagon-Loading-Conveyor.mp4',
      ],
    },
    'gravity-chute-conveyor': {
      title: 'Gravity Chute Conveyor Videos',
      description: 'FRP and gravity-based chute conveyor systems for smooth material flow.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/FRP-Gravity-Spiral-Chute.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2024/04/WhatsApp-Video-2024-04-08-at-15.56.33.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/FRP-Chute-.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/FRP-Chute-with-conveyor.mp4',
      ],
    },
    'overhead-conveyor': {
      title: 'Overhead Conveyor Videos',
      description: 'Overhead conveyor systems for efficient space utilization and material handling.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Overhead-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Overhead-Conveyor-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Bag-handling-overhead-conveyor-systems-from-vivian.mp4',
        'https://youtu.be/JNL5hpmHP-Y',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Overhead-Conveyor.mp4',
      ],
    },
    'overband-magnetic-separator': {
      title: 'Overband Magnetic Separator Videos',
      description: 'Magnetic separation systems for removing ferrous materials from conveyor belts.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-6.mp4',
      ],
    },
    'incline-decline-conveyor': {
      title: 'Incline & Decline Conveyor Videos',
      description: 'Inclined and declined belt conveyors for elevation changes in material handling.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Inclined-Belt-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Inclined-Belt-Conveyor-4-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Decline-Belt-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Inclined-Belt-Conveyor-2.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Inclined-Belt-Conveyor-4.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Incline-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Incline-Conveyor-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Decline-Conveyor-02.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Decline-Unloading-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Incline-Conveyor-01.mp4',
        "https://vivianconveyors.in/wp-content/uploads/2026/10/Decline-Conveyor-Reliance-1-1.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/Biscuit-Incline-Decline-Conveyor-1.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/Biscuit-Incline-Conveyor2-1.mp4-1.mp4"
      ],
    },
    'truck-loader': {
      title: 'Truck Loader Videos',
      description: 'Truck loading and unloading conveyor systems for efficient logistics operations.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Truck-Loading-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Truck-Loader.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Vivian-Conveyors-Truck-Loading-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Unloading-with-Mobile-Convyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Unloading-Bags.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Unloading-Bags-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Loading-Box.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Loading-Box-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Loading-Bags.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-loading-Rolls.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Loading-Oil-Tin.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Loading-Loose-Material.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Loading-Bags-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Loading-Bricks.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Truck-Loader-Cum-Stacker.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/truck-loader-1.mp4',
        "https://vivianconveyors.in/wp-content/uploads/2026/10/Platform-Vivian-Truck-Loading-Conveyor-1.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/Oil-Tin-Loading-Truck-Loading-1.mp4"
      ],
    },
    'tractor-conveyor': {
      title: 'Tractor Conveyor Videos',
      description: 'Tractor-mounted conveyor systems for agricultural and mobile applications.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Tractor-Covnveyor-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Tractor-Conveyor-2.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Tractor-Conveyor-3.mp4',
      ],
    },
    'slat-chain-conveyor': {
      title: 'Slat Chain Conveyor Videos',
      description: 'Heavy-duty slat chain conveyor systems for robust material handling.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-01-at-11.20.52.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/08/WhatsApp-Video-2025-08-09-at-15.55.36.mp4',
        "https://vivianconveyors.in/wp-content/uploads/2026/10/VIDEO-2026-10-19-18-02-38.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/VIDEO-2026-10-19-18-02-06.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/VIDEO-2026-10-19-18-05-02.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/VIDEO-2026-10-19-18-31-35.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/VIDEO-2026-10-19-18-32-24.mp4"
      ],
    },
    'bag-stacker': {
      title: 'Bag Stacker Videos',
      description: 'Hydraulic bag stacking conveyors for efficient warehouse operations.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Bag-Stacker.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Hydraulic-belt-Stacker-20-Feet-Delivery-Height.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Hydraulic-Belt-Stacker-Vivian-Conveyors-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/05/WhatsApp-Video-2025-05-28-at-20.20.21.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/06/WhatsApp-Video-2025-06-09-at-11.06.54.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/06/WhatsApp-Video-2025-06-09-at-11.14.19.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/06/WhatsApp-Video-2025-06-09-at-11.14.03.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Bag-Stacker-001.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Bag-Stacker-004.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Box-Stacker-Conveyor.mp4',
        "https://vivianconveyors.in/wp-content/uploads/2026/10/Vivian-box-stacker-video-1.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/Vivian-Bag-stacker-Video-1.mp4"
      ],
    },
     'trough-stacker': {
      title: 'Trough Stacker Videos',
      description: 'Trough stacking conveyor systems for efficient material handling.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2026/10/trough-belt-conveyor-food-grade-belt3-1.mp4',
        "https://vivianconveyors.in/wp-content/uploads/2026/10/trough-belt-conveyor-food-grade-belt1-1.mp4",
        "https://vivianconveyors.in/wp-content/uploads/2026/10/trough-belt-conveyor-food-grade-belt-1.mp4"
      ],
    },
    'stainless-steel-spiral-gravity-chute': {
      title: 'Stainless Steel Spiral Gravity Chute Videos',
      description: 'SS spiral chutes for hygienic and efficient material flow in food and pharma industries.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-4.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-5.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/SS-Chute.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/SS-Chute-004.mp4',
      ],
    },
    'bucket-elevator': {
      title: 'Bucket Elevator Videos',
      description: 'Vertical bucket elevators for efficient bulk material handling.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/05/WhatsApp-Video-2025-05-19-at-14.02.31.mp4',
      ],
    },
     'bag-diverter': {
      title: 'Bag Diverter Videos',
      description: 'Vertical bucket elevators for efficient bulk material handling.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2026/10/Bag-Diverter-1.mp4',
        "https://vivianconveyors.in/wp-content/uploads/2026/10/bag-diverter-with-truck-loading-1.mp4"
      ],
    },

      'butterfly-conveyor': {
      title: 'Butterfly Conveyor Videos',
      description: 'Specialized butterfly conveyors for unique material handling requirements.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2026/10/Butterfly-conveyor-1.mp4',
        '/videos/butterfly-conveyor-video-1.mp4',
        '/videos/butterfly-conveyor-video-2.mp4',
      ],
    },
    'barge-ship-loading': {
      title: 'Barge & Ship Loading Conveyor Videos',
      description: 'Marine conveyor systems for barge and ship loading operations.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Ship-Loading-_-Barge-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-14-at-12.13.20.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Barge-Cement-Unloading-Conveyor.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/04/Barge-Conveyor.mp4',
      ],
    },
    'vertical-conveyor': {
      title: 'Vertical Conveyor Videos',
      description: 'Vertical conveyor systems for space-efficient material elevation.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-13-at-14.11.23.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-13-at-14.11.23-1.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-16-at-16.47.57.mp4',
      ],
    },
    'other-conveyor': {
      title: 'Other Conveyor Videos',
      description: 'Specialized conveyor systems for unique material handling requirements.',
      videos: [
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Gas-Cylinder-Unloading.mp4',
        'https://vivianconveyors.in/wp-content/uploads/2025/11/Flat-Conveyor-Warehouse.mp4',
      ],
    },
  };


  const currentData = videoData[slug];

  if (!currentData) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-white text-gray-900 flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Video Gallery Not Found</h1>
            <Link to="/" className="text-red-500 hover:text-red-600">
              Return to Home
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 text-gray-900 pt-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            to="/"
            className="inline-flex items-center text-red-500 hover:text-red-600 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold mb-2 text-gray-900">{currentData.title}</h1>
          <p className="text-gray-600 text-lg">{currentData.description}</p>
        </div>
      </div>

      {/* Video Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentData.videos.map((videoUrl, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-red-500 relative h-64"
            >
              <VideoPreview
                video={videoUrl}
                image="/api/placeholder/800/450"
                alt={`${currentData.title} - Video ${index + 1}`}
                className="w-full h-full object-cover"
                videoStart={0}
                videoEnd={3}
              />
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CTASection 
          ctaSection={{
            title: "Interested in Our Conveyors?",
            subtitle: "Get a custom quote for your material handling requirements"
          }}
          background="bg-bg2"
        />
      </div>
      </div>
      <Footer />
    </>
  );
};

export default VideoGallery;

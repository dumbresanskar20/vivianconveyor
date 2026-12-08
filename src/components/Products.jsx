import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Truck, Package, Settings,Link } from "lucide-react";
import telescopicImage from "@/assets/telescopic.jpg";
import VideoPreview from "./VideoPreview";

const Products = () => {
  const products = [
    {
      icon: <Truck size={32} />,
      link: "/telescopic-conveyor",
      title: "Telescopic Conveyor",
      description: "Mobile belt conveyor systems for truck loading and unloading operations with extendable length capability.",
      image: telescopicImage,
      video: "https://vivianconveyors.in/wp-content/uploads/2025/03/Telescopic-Conveyor-1.mp4",
      features: [
        "Extendable Length Design",
        "Mobile & Portable",
        "Heavy Load Capacity",
        "Easy Operation",
        "Weather Resistant"
      ],
      applications: ["Truck Loading", "Dock Operations", "Warehouse Transfer", "Bulk Material Handling"]
    },
    {
      icon: <Package size={32} />,
      link: "/bag-stacker",
      title: "Bag Stacker",
      description: "Automated bag stacking solutions for efficient material handling in warehouses and distribution centers.",
      image: telescopicImage,
      video: "https://vivianconveyors.in/wp-content/uploads/2025/04/Hydraulic-belt-Stacker-20-Feet-Delivery-Height.mp4",
      features: [
        "Automated Stacking",
        "Adjustable Height",
        "High Speed Operation",
        "Safety Features",
        "Remote Control"
      ],
      applications: ["Bag Handling", "Palletizing", "Warehouse Operations", "Distribution Centers"]
    },
    {
      icon: <Settings size={32} />,
      link: "/incline-decline-conveyor",
      title: "Incline Decline Conveyor",
      description: "Specialized conveyor systems designed to move materials between different elevations.",
      image: telescopicImage,
      video:"https://vivianconveyors.in/wp-content/uploads/2025/04/Inclined-Belt-Conveyor.mp4",
      features: [
        "Incline/Decline Design",
        "Gravity-assisted movement (decline)",
        "Space-saving design for efficient layout",
        "Customizable speed and capacity",
        "Suitable for a wide range of materials"
      ],
      applications: ["Material Handling", "Warehouse Operations", "Distribution Centers"]
    },
    {
      icon: <Settings size={32} />,
      link: "/multi-utility-conveyor",
      title: "Multi Utility Conveyor",
      description: "Versatile conveyor systems designed for multiple applications with butterfly boom configuration for flexible material handling.",
      image: telescopicImage,
      video: "https://vivianconveyors.in/wp-content/uploads/2025/04/Multi-Utility-Conveyor.mp4",
      features: [
        "Butterfly Boom Design",
        "360° Rotation Capability",
        "Multiple Application Support",
        "Hydraulic Operation",
        "Flexible Positioning"
      ],
      applications: ["Agricultural Products", "Industrial Materials", "Food Processing", "Chemical Handling"]
    },
    {
      icon: <Settings size={32} />,
      link: "/mobile-conveyor",
      title: "Mobile Conveyor",
      description: "Portable conveyor systems with wheels and hydraulic cylinders for easy movement and positioning in various locations.",
      image: telescopicImage,
      video: "https://vivianconveyors.in/wp-content/uploads/2025/11/Mobile-Conveyor03.mp4",
      features: [
        "Mobile & Portable Design",
        "Hydraulic Cylinder Support",
        "Solid Tires & Castor Wheels",
        "Quick Installation",
        "Custom Sizing Available"
      ],
      applications: ["Warehouse Operations", "Loading Docks", "Material Transfer", "Temporary Installations"]
    },
    {
      icon: <Settings size={32} />,
      link: "/truck-loader",
      title: "Truck Loader Conveyor",
      description: "Hydraulically adjustable, telescopic conveyors designed for efficient loading and unloading of trucks and containers.",
      image: telescopicImage,
      video: "https://vivianconveyors.in/wp-content/uploads/2025/04/Truck-Loader.mp4",
      features: [
        "Hydraulic Height Adjustment",
        "Telescopic Design",
        "Smooth Slider Bed",
        "Front Power Switch",
        "Front Boom Operation"
      ],
      applications: [
        "E-commerce Logistics",
        "FMCG & Cold Storage",
        "Bulk Goods Handling"
      ]
    }
  ];

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-secondary/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-[#E93535]">Products</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span className="font-bold text-[#E93535]">vivian</span> as manufacturer & exporter have executed various projects in India & abroad 
            and have supplied mobile belt conveyor, bag stacker, truck loading telescopic conveyor systems.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => (
            <Card onClick={() => window.location.href = product.link} key={index} className="group bg-card/60 backdrop-blur-sm border-border/40 hover:border-[#E93535]/50 transition-all duration-500 hover:shadow-elegant cursor-pointer overflow-hidden">
              {/* Product Image */}
              <div className="relative h-64 overflow-hidden" onClick={(e) => e.stopPropagation()}>
                
                <VideoPreview
                  video={product.video}
                  image={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  videoStart={product.video_start}
                  videoEnd={product.video_end}
                />

                <div className="absolute bottom-4 left-4 text-[#E93535]">
                  {/* {product.icon} */}
            
                </div>
              </div>

              {/* Product Content */}
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-[#E93535] transition-colors duration-300 mb-3">
                    {product.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-3">Key Features:</h4>
                  <div className="space-y-2">
                    {product.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 white rounded-full mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Applications */}
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-3">Applications:</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app, appIndex) => (
                      <span key={appIndex} className="bg-[#E93535]/20 text-xs px-2 py-1 rounded-full">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex items-center justify-center gap-2 flex-1 group-hover:border-[#E93535] group-hover: transition-all duration-300"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open(product.link, '_blank');
                  }}
                >
                  <span>Learn More</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={16} />
                </Button>
              
                {/* <Button 
                  variant="ghost" 
                  size="sm" 
                  className="flex items-center justify-center text-[#E93535] hover:text-[#E93535] hover:bg-[#E93535]/10"
                >
                  <Download size={16} />
                </Button> */}
              </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Download Brochure Section */}
        <div className="text-center">
          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/40">
            <h3 className="text-2xl font-bold text-foreground mb-4">Complete Product Catalog</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Download our comprehensive brochure to explore our full range of conveyor systems, 
              technical specifications, and application details.
            </p>
            <Button 
              onClick={() => window.open('https://vivianconveyors.in/wp-content/uploads/2022/02/Brochure-New-1-2.pdf', '_blank')}
              size="xl" 
              className="group flex items-center mx-auto bg-[#E93535] hover:bg-[#E93535]/90 text-[#E93535]-foreground"
            >
              <Download className="mr-3 group-hover:scale-110 transition-transform duration-300 mx-[5px]" size={20} />
              <span className="mx-[5px]">Download PDF Brochure</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;